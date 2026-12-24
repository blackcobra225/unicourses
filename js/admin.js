'use strict';
/* Admin — A/L University Course Selection Guide (owner only, English).
   No PIN is shipped. First open sets the Admin PIN in the Google Sheet
   (hash only). Delegated listeners only, no inline handlers.
   v1.1: WhatsApp buttons, Z/Safe/status filters, most-selected courses,
   stream/district charts, daily new students, course demand, preference
   exports (CSV + PDF), Admin notes + follow-up status, backup reminder,
   aptitude-test dates, deadline, guidance requests, message segments,
   vCard export. Visible label "High Target" (internal keys unchanged). */
let CONFIG={googleSheetsWebAppUrl:'',announcement:''};
let DATA=null;
let pin='',dashboard=null,selected=null,busy=false,autoRefresh=true,refreshTimer=null,lastUpdated='';
let exportBusy=false,showBackupGuide=false,adminMsg='';
let filter={q:'',stream:'',district:'',zMin:'',zMax:'',minSafe:'',status:'',guidance:'',demandQ:''};
let aptDraft=null,deadlineDraft=null;
const STREAM_LABEL={arts:'Arts',commerce:'Commerce',biological:'Biological Science',physical:'Physical Science',engineering_technology:'Engineering Technology',biosystems_technology:'Biosystems Technology'};
const STATUSES=['New','Guided','Applied','Selected'];
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function backendUrl(){return (CONFIG.googleSheetsWebAppUrl||'').trim();}
function post(payload){
  return fetch(backendUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)}).then(r=>r.json());
}
function app(){return document.getElementById('admin-app');}

/* ---------- pure aggregation helpers (node harness tested) ---------- */
function offeringInfo(unicode,data){
  if(!data||!data.offerings)return {unicode:unicode,course:'',university:''};
  const o=data.offerings.find(x=>x.unicode===unicode);
  if(!o)return {unicode:unicode,course:'',university:''};
  const c=(data.courses||[]).find(x=>x.code===o.course_code);
  return {unicode:unicode,course:c?c.course_en:o.course_code,university:o.university_en};
}
function aggregateMostSelected(students,data){
  const counts={};let withPrefs=0;
  (students||[]).forEach(s=>{
    const prefs=s.preferences||[];
    if(prefs.length)withPrefs++;
    [...new Set(prefs)].forEach(u=>{counts[u]=(counts[u]||0)+1;});
  });
  return Object.keys(counts).map(u=>{
    const info=offeringInfo(u,data);
    return {unicode:u,course:info.course,university:info.university,
      count:counts[u],pct:withPrefs?Math.round(counts[u]/withPrefs*1000)/10:0};
  }).sort((a,b)=>b.count-a.count||a.unicode.localeCompare(b.unicode));
}
function aggregateCounts(students,key,labelFn){
  const counts={};
  (students||[]).forEach(s=>{
    const v=s[key];if(!v)return;
    counts[v]=(counts[v]||0)+1;
  });
  return Object.keys(counts).map(k=>({key:k,label:labelFn?labelFn(k):k,count:counts[k]}))
    .sort((a,b)=>b.count-a.count||String(a.label).localeCompare(String(b.label)));
}
function aggregateDemand(students,data){
  const counts={};
  (students||[]).forEach(s=>{
    [...new Set(s.eligibleUniCodes||[])].forEach(u=>{counts[u]=(counts[u]||0)+1;});
  });
  return Object.keys(counts).map(u=>{
    const info=offeringInfo(u,data);
    return {unicode:u,course:info.course,university:info.university,count:counts[u]};
  }).sort((a,b)=>b.count-a.count||a.unicode.localeCompare(b.unicode));
}
function colomboDayKey(ms){return new Date(ms+5.5*3600*1000).toISOString().slice(0,10);}
function dailyNewStudents(students,nowMs){
  const counts={},out=[];
  for(let i=13;i>=0;i--){
    const key=colomboDayKey(nowMs-i*86400000);
    counts[key]=0;out.push({date:key,count:0});
  }
  (students||[]).forEach(s=>{
    const t=s.firstSeen?Date.parse(s.firstSeen):NaN;
    if(isNaN(t))return;
    const key=colomboDayKey(t);
    if(Object.prototype.hasOwnProperty.call(counts,key))counts[key]++;
  });
  out.forEach(d=>{d.count=counts[d.date];});
  return out;
}
function filterStudentsPure(students,f){
  let list=(students||[]).slice();
  if(f.stream)list=list.filter(s=>s.stream===f.stream);
  if(f.district)list=list.filter(s=>s.district===f.district);
  if(f.status)list=list.filter(s=>(s.followUpStatus||'New')===f.status);
  if(f.guidance==='requested')list=list.filter(s=>!!s.guidanceRequested);
  else if(f.guidance==='pending')list=list.filter(s=>!!s.guidanceRequested&&!s.guidanceHandled);
  if(f.zMin!==''&&f.zMin!=null&&!isNaN(parseFloat(f.zMin)))
    list=list.filter(s=>s.zScore!==''&&s.zScore!=null&&parseFloat(s.zScore)>=parseFloat(f.zMin));
  if(f.zMax!==''&&f.zMax!=null&&!isNaN(parseFloat(f.zMax)))
    list=list.filter(s=>s.zScore!==''&&s.zScore!=null&&parseFloat(s.zScore)<=parseFloat(f.zMax));
  if(f.minSafe!==''&&f.minSafe!=null&&!isNaN(parseFloat(f.minSafe)))
    list=list.filter(s=>s.safeCount!=null&&Number(s.safeCount)>=parseFloat(f.minSafe));
  if(f.q){
    const q=String(f.q).toLowerCase();
    list=list.filter(s=>(s.whatsapp+' '+s.name+' '+s.indexNo+' '+s.district+' '+
      (STREAM_LABEL[s.stream]||s.stream)).toLowerCase().indexOf(q)>=0);
  }
  return list;
}
function prefExportRows(students,data){
  const rows=[];
  (students||[]).forEach(s=>{
    (s.preferences||[]).forEach((u,i)=>{
      const info=offeringInfo(u,data);
      rows.push({whatsapp:s.whatsapp,name:s.name||'',indexNo:s.indexNo||'',
        stream:STREAM_LABEL[s.stream]||s.stream||'',district:s.district||'',
        zScore:s.zScore||'',preference:i+1,unicode:u,
        course:info.course,university:info.university});
    });
  });
  return rows;
}
function waMessageLink(student){
  const name=(student&&student.name)?' '+student.name:'';
  const msg='Assalamu alaikum'+name+', this is Rashidh Hanaan. '+
    'I saw your details in the A/L University Course Selection Guide. '+
    'Please reply here if you need help checking your eligible courses and preference list.';
  return 'https://wa.me/'+String(student.whatsapp||'').replace(/\D/g,'')+
    '?text='+encodeURIComponent(msg);
}
function backupDue(backupLast,nowMs){
  if(!backupLast)return true;
  const t=Date.parse(backupLast);
  if(isNaN(t))return true;
  return nowMs-t>7*86400000;
}

function aptitudeCourses(data){
  if(!data||!data.courses)return [];
  const byCode={};
  (data.courses||[]).forEach(c=>{
    if(!(c.aptitude_test||c.aptitude))return;
    const code=String(c.code||'');
    if(!code)return;
    if(!byCode[code])byCode[code]={code:code,name:c.course_en||code,uniCodes:[]};
  });
  (data.offerings||[]).forEach(o=>{
    if(byCode[o.course_code]&&byCode[o.course_code].uniCodes.indexOf(o.unicode)<0)
      byCode[o.course_code].uniCodes.push(o.unicode);
  });
  return Object.keys(byCode).sort().map(k=>{
    byCode[k].uniCodes.sort();return byCode[k];
  });
}
function segmentCounts(students){
  const list=students||[];
  const byStatus={};STATUSES.forEach(st=>{byStatus[st]=0;});
  let guidanceRequested=0,guidancePending=0;
  list.forEach(s=>{
    const st=s.followUpStatus||'New';
    if(byStatus[st]==null)byStatus[st]=0;
    byStatus[st]++;
    if(s.guidanceRequested){guidanceRequested++;if(!s.guidanceHandled)guidancePending++;}
  });
  return {total:list.length,byStatus:byStatus,
    guidanceRequested:guidanceRequested,guidancePending:guidancePending,
    byStream:aggregateCounts(list,'stream',k=>STREAM_LABEL[k]||k),
    byDistrict:aggregateCounts(list,'district')};
}
function vCardEscape(v){
  return String(v==null?'':v).replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n')
    .replace(/;/g,'\\;').replace(/,/g,'\\,');
}
function buildVCard(students){
  const cards=(students||[]).map(s=>{
    let digits=String(s.whatsapp||'').replace(/\D/g,'');
    if(/^0\d{9}$/.test(digits))digits='94'+digits.slice(1);
    else if(/^7\d{8}$/.test(digits))digits='94'+digits;
    const tel=digits?('+'+digits):'';
    const noteParts=[];
    if(s.stream)noteParts.push('Stream: '+(STREAM_LABEL[s.stream]||s.stream));
    if(s.district)noteParts.push('District: '+s.district);
    if(s.zScore)noteParts.push('Z-score: '+s.zScore);
    noteParts.push('Status: '+(s.followUpStatus||'New'));
    if(s.guidanceRequested)noteParts.push('Guidance: '+(s.guidanceHandled?'handled':'pending'));
    return ['BEGIN:VCARD','VERSION:3.0',
      'FN:'+vCardEscape(s.name||s.whatsapp||tel),
      tel?('TEL;TYPE=CELL:'+tel):'',
      'NOTE:'+vCardEscape(noteParts.join('; ')),
      'END:VCARD'].filter(Boolean).join('\r\n');
  });
  return cards.length?cards.join('\r\n')+'\r\n':'';
}
function messageTemplates(){
  return [
   {id:'general-en',lang:'English',label:'General reminder',text:'Assalamu alaikum {name}, this is Rashidh Hanaan. A gentle reminder to check your eligible university courses and complete your preference list in the A/L University Course Selection Guide. Please reply here if you need any help. Thank you.'},
   {id:'guidance-en',lang:'English',label:'Guidance follow-up',text:'Assalamu alaikum {name}, this is Rashidh Hanaan. You requested guidance about your university course selection. I am happy to help you check your eligible courses and preference list. Please reply here with a suitable time. Thank you.'},
   {id:'deadline-en',lang:'English',label:'Deadline reminder',text:'Assalamu alaikum {name}, this is Rashidh Hanaan. A kind reminder to complete and submit your university application / preference list before {deadline}. Please check your details carefully and reply here if you need any help. Thank you.'},
   {id:'general-ta',lang:'தமிழ்',label:'General reminder',text:'அஸ்ஸலாமு அலைக்கும் {name}, நான் Rashidh Hanaan. உங்களுக்குத் தகுதியான பல்கலைக்கழகப் பாடநெறிகளைச் சரிபார்த்து, உங்கள் விருப்பப் பட்டியலை நிறைவு செய்யுமாறு அன்புடன் நினைவூட்டுகிறேன். உதவி தேவைப்பட்டால் இங்கே பதிலளிக்கவும். நன்றி.'},
   {id:'guidance-ta',lang:'தமிழ்',label:'Guidance follow-up',text:'அஸ்ஸலாமு அலைக்கும் {name}, நான் Rashidh Hanaan. பல்கலைக்கழகப் பாடநெறித் தேர்வு குறித்து நீங்கள் வழிகாட்டலைக் கேட்டிருந்தீர்கள். உங்களுக்குத் தகுதியான பாடநெறிகளையும் விருப்பப் பட்டியலையும் சரிபார்க்க உதவ நான் தயாராக இருக்கிறேன். பொருத்தமான நேரத்தை இங்கே பதிலாக அனுப்பவும். நன்றி.'},
   {id:'deadline-ta',lang:'தமிழ்',label:'Deadline reminder',text:'அஸ்ஸலாமு அலைக்கும் {name}, நான் Rashidh Hanaan. {deadline} திகதிக்கு முன்னர் உங்கள் பல்கலைக்கழக விண்ணப்பத்தையும் விருப்பப் பட்டியலையும் நிறைவு செய்து சமர்ப்பிக்குமாறு அன்புடன் நினைவூட்டுகிறேன். விபரங்களைக் கவனமாகச் சரிபார்க்கவும்; உதவி தேவைப்பட்டால் இங்கே பதிலளிக்கவும். நன்றி.'},
   {id:'general-si',lang:'සිංහල',label:'General reminder',text:'ආයුබෝවන් {name}, මම Rashidh Hanaan. ඔබට සුදුසු විශ්වවිද්‍යාල පාඨමාලා පරීක්ෂා කර ඔබේ කැමැත්ත ලැයිස්තුව සම්පූර්ණ කරන ලෙස කරුණාවෙන් මතක් කරමි. උපකාරයක් අවශ්‍ය නම් මෙතැනින් පිළිතුරු දෙන්න. ස්තූතියි.'},
   {id:'guidance-si',lang:'සිංහල',label:'Guidance follow-up',text:'ආයුබෝවන් {name}, මම Rashidh Hanaan. විශ්වවිද්‍යාල පාඨමාලා තේරීම පිළිබඳව ඔබ මඟපෙන්වීමක් ඉල්ලා තිබුණි. ඔබට සුදුසු පාඨමාලා සහ කැමැත්ත ලැයිස්තුව පරීක්ෂා කිරීමට උපකාර කිරීමට මම සූදානම්. සුදුසු වේලාවක් මෙතැනින් පිළිතුරු ලෙස එවන්න. ස්තූතියි.'},
   {id:'deadline-si',lang:'සිංහල',label:'Deadline reminder',text:'ආයුබෝවන් {name}, මම Rashidh Hanaan. {deadline} දිනට පෙර ඔබේ විශ්වවිද්‍යාල අයදුම්පත සහ කැමැත්ත ලැයිස්තුව සම්පූර්ණ කර ඉදිරිපත් කරන ලෙස කරුණාවෙන් මතක් කරමි. විස්තර හොඳින් පරීක්ෂා කරන්න; උපකාරයක් අවශ්‍ය නම් මෙතැනින් පිළිතුරු දෙන්න. ස්තූතියි.'}
  ];
}
if(typeof module!=='undefined'&&module.exports){
  module.exports={aggregateMostSelected,aggregateCounts,aggregateDemand,
    dailyNewStudents,filterStudentsPure,prefExportRows,waMessageLink,backupDue,offeringInfo,buildPrefsPdf,
    aptitudeCourses,segmentCounts,buildVCard,messageTemplates};
}

function pdfEscape(s){return String(s).replace(/[^\x20-\x7E]/g,'').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
function buildPrefsPdf(students,data){
  /* Grouped by student, A4 landscape, real generated PDF. */
  const lines=[];
  students.forEach(s=>{
    lines.push({bold:true,text:(s.name||'Student')+'  '+s.whatsapp+
      (s.indexNo?'  Index: '+s.indexNo:'')+'  '+(STREAM_LABEL[s.stream]||s.stream||'')+
      '  '+(s.district||'')+'  Z-score: '+(s.zScore||'')});
    const rows=prefExportRows([s],data);
    if(!rows.length)lines.push({text:'   (no preferences saved)'});
    rows.forEach(r=>lines.push({text:'   '+r.preference+'. '+r.unicode+'  '+r.course+'  —  '+r.university}));
    lines.push({text:''});
  });
  if(!lines.length)lines.push({text:'No students in the current filter.'});
  const perPage=34,pages=[];
  for(let i=0;i<lines.length;i+=perPage)pages.push(lines.slice(i,i+perPage));
  const objects=[],pageIds=[];
  function addObj(content){objects.push(content);return objects.length;}
  const fontId=addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBId=addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  pages.forEach((pageLines,pi)=>{
    let c='BT /F2 15 Tf 36 548 Td (UGC Course Guide - Student Preference Lists) Tj ET\n';
    c+='BT /F1 10 Tf 36 530 Td (Exported '+new Date().toISOString().slice(0,10)+
      '  Students: '+students.length+'  Guide only - confirm in official UGC Handbook 2025/2026) Tj ET\n';
    let y=504;
    pageLines.forEach(l=>{
      c+='BT /'+(l.bold?'F2':'F1')+' '+(l.bold?'11':'10')+' Tf 36 '+y+' Td ('+
        pdfEscape(String(l.text).slice(0,150))+') Tj ET\n';
      y-=15;
    });
    c+='BT /F1 8 Tf 36 30 Td (Page '+(pi+1)+' of '+pages.length+
      '  Developed by Rashidh Hanaan (0722060030)) Tj ET\n';
    const streamId=addObj('<< /Length '+c.length+' >>\nstream\n'+c+'endstream');
    const pageId=addObj('<< /Type /Page /Parent PAGES_ID 0 R /MediaBox [0 0 842 595] /Contents '+
      streamId+' 0 R /Resources << /Font << /F1 '+fontId+' 0 R /F2 '+fontBId+' 0 R >> >> >>');
    pageIds.push(pageId);
  });
  const pagesId=addObj('<< /Type /Pages /Kids ['+pageIds.map(id=>id+' 0 R').join(' ')+'] /Count '+pageIds.length+' >>');
  const catalogId=addObj('<< /Type /Catalog /Pages '+pagesId+' 0 R >>');
  let pdf='%PDF-1.4\n';const offsets=[0];
  objects.forEach((content,i)=>{
    offsets.push(pdf.length);
    pdf+=(i+1)+' 0 obj\n'+content.replace(/PAGES_ID/g,String(pagesId))+'\nendobj\n';
  });
  const xref=pdf.length;
  pdf+='xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
  for(let i=1;i<=objects.length;i++)pdf+=String(offsets[i]).padStart(10,'0')+' 00000 n \n';
  pdf+='trailer\n<< /Size '+(objects.length+1)+' /Root '+catalogId+' 0 R >>\nstartxref\n'+xref+'\n%%EOF';
  return new Blob([pdf],{type:'application/pdf'});
}
/* ---------- browser admin ---------- */
if(typeof document!=='undefined'){
function header(){
  return '<header class="top"><div class="wrap"><h1>Admin — A/L University Course Selection Guide</h1>'+
  '<p class="sub">Student check-page data, preference lists and visitors from your Google Sheet.</p></div></header>';
}
function banner(){
  if(!backendUrl())return '<div class="warnbox"><b>Backend not connected.</b> Put your Google Apps Script /exec URL in data/config.json, redeploy, then reload. See GOOGLE-SHEETS-SETUP.txt. Until then student data stays on each student device only.</div>';
  return '<div class="okbox">Google Sheets backend connected.</div>';
}
function renderPin(mode,error){
  const isSet=mode==='set';
  app().innerHTML=header()+'<main class="wrap">'+banner()+
  '<section class="card" style="max-width:460px;margin:24px auto"><h2>'+(isSet?'Set Admin PIN':'Admin login')+'</h2>'+
  (isSet?'<p>First open: set your 4–6 digit Admin PIN. The first person to set it becomes Admin — do this before sharing the student link.</p>':'<p>Enter your Admin PIN.</p>')+
  '<label for="pin">Admin PIN</label><input id="pin" type="password" inputmode="numeric" autocomplete="off" maxlength="6">'+
  (isSet?'<label for="pin2">Confirm PIN</label><input id="pin2" type="password" inputmode="numeric" autocomplete="off" maxlength="6">':'')+
  (error?'<div class="err">'+esc(error)+'</div>':'')+
  '<button type="button" class="btn wide" data-action="'+(isSet?'set-pin':'login')+'"'+(busy||!backendUrl()?' disabled':'')+'>'+
  (busy?'<span class="spinner"></span> Please wait…':(isSet?'Set PIN and open Admin':'Login'))+'</button>'+
  '<p class="small">Forgot PIN? Open your private Google Sheet → Settings tab → delete the adminPinHash row, then reload this page and set a new PIN.</p>'+
  '</section><footer>Developed by Rashidh Hanaan (0722060030)</footer></main>';
  const inp=document.getElementById('pin');
  if(inp){inp.focus();inp.addEventListener('keydown',e=>{if(e.key==='Enter')submitPin(mode);});}
}
function lockInfo(){
  try{return JSON.parse(localStorage.getItem('ugc-guide-admin-lock')||'{"fails":0,"until":0}');}catch(e){return {fails:0,until:0};}
}
function submitPin(mode){
  const p=(document.getElementById('pin')||{}).value||'';
  if(mode==='set'){
    const p2=(document.getElementById('pin2')||{}).value||'';
    if(!/^\d{4,6}$/.test(p)){renderPin('set','PIN must be 4–6 digits.');return;}
    if(p!==p2){renderPin('set','PIN and Confirm PIN do not match.');return;}
    busy=true;renderPin('set');
    post({action:'setPin',pin:p}).then(r=>{
      busy=false;
      if(r&&r.ok){pin=p;loadDashboard();}
      else renderPin('set',(r&&r.error)||'Could not set PIN.');
    }).catch(()=>{busy=false;renderPin('set','Backend did not respond. Check the URL in data/config.json.');});
    return;
  }
  const lock=lockInfo();
  if(Date.now()<lock.until){renderPin('login','Too many wrong tries. Wait 5 minutes and try again.');return;}
  busy=true;renderPin('login');
  post({action:'adminLogin',pin:p}).then(r=>{
    busy=false;
    if(r&&r.ok){pin=p;try{localStorage.removeItem('ugc-guide-admin-lock');}catch(e){}loadDashboard();}
    else{
      lock.fails=(lock.fails||0)+1;
      if(lock.fails>=5){lock.until=Date.now()+5*60*1000;lock.fails=0;}
      try{localStorage.setItem('ugc-guide-admin-lock',JSON.stringify(lock));}catch(e){}
      renderPin('login','Wrong PIN.');
    }
  }).catch(()=>{busy=false;renderPin('login','Backend did not respond. Check the URL in data/config.json.');});
}
function loadDashboard(){
  busy=true;if(dashboard)renderDashboard();
  return Promise.all([
    post({action:'getDashboard',pin:pin}),
    post({action:'getAnnouncement',pin:pin}).catch(()=>null)
  ]).then(([dash,ann])=>{
    busy=false;
    if(!dash||!dash.ok){renderPin('login',(dash&&dash.error)||'Could not load dashboard.');return;}
    dashboard=dash;
    if(!dashboard.aptitudeDates)dashboard.aptitudeDates={};
    if(!dashboard.deadline)dashboard.deadline={date:'',label:''};
    if(ann&&ann.ok){dashboard.announcement=ann.announcement||'';dashboard.announcementExpiry=ann.announcementExpiry||'';}
    if(selected){
      selected=(dashboard.students||[]).find(s=>s.whatsapp===selected.whatsapp)||selected;
    }
    lastUpdated=new Date().toLocaleTimeString();
    renderDashboard();scheduleRefresh();
  }).catch(()=>{busy=false;if(dashboard)renderDashboard();});
}
function scheduleRefresh(){
  if(refreshTimer)clearInterval(refreshTimer);
  refreshTimer=setInterval(()=>{
    if(!autoRefresh||document.hidden||busy||exportBusy||!pin)return;
    if(selected)return; /* never re-render under an open student modal */
    const ae=document.activeElement;
    if(ae&&(['ann-text','ann-expiry','s-q','demand-q','admin-note','deadline-date','deadline-label'].indexOf(ae.id)>=0||
      String(ae.id||'').indexOf('apt-')===0))return;
    loadDashboard();
  },30000);
}
function fmtDate(iso){
  if(!iso)return '—';
  const d=new Date(iso);if(isNaN(d))return iso;
  return d.toLocaleString('en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
}
function filteredStudents(){return filterStudentsPure((dashboard&&dashboard.students)||[],filter);}
function chartHtml(title,daily){
  const max=Math.max(1,...(daily||[]).map(d=>d.count));
  return '<h3>'+esc(title)+'</h3><div class="chart">'+
  (daily||[]).map(d=>'<div class="barcol"><span class="barval">'+d.count+'</span><div class="bar" style="height:'+Math.max(3,Math.round(d.count/max*95))+'px"></div><span class="barlabel">'+esc(d.date.slice(5))+'</span></div>').join('')+
  '</div>';
}
function hbarHtml(title,rows){
  if(!rows.length)return '<h3>'+esc(title)+'</h3><p class="small">No data yet.</p>';
  const max=Math.max(1,...rows.map(r=>r.count));
  return '<h3>'+esc(title)+'</h3>'+rows.map(r=>
    '<div class="hbar-row"><span class="hbar-label">'+esc(r.label)+'</span>'+
    '<span class="hbar-track"><span class="hbar-fill" style="width:'+Math.round(r.count/max*100)+'%"></span></span>'+
    '<b>'+r.count+'</b></div>').join('');
}
function statusBadge(s){
  const st=s.followUpStatus||'New';
  return '<span class="badge status-'+st.toLowerCase()+'">'+esc(st)+'</span>';
}
function guidanceBadge(s){
  if(!s.guidanceRequested)return '';
  return s.guidanceHandled
    ? ' <span class="badge" style="background:#e6f4ea;color:#137333">Guidance ✓</span>'
    : ' <span class="badge" style="background:#fef7e0;color:#b06000">Guidance pending</span>';
}
function aptitudeHtml(){
  const courses=aptitudeCourses(DATA);
  const saved=dashboard.aptitudeDates||{};
  const values=aptDraft||saved;
  let h='<section class="card"><h2>Aptitude test dates</h2>'+
  '<p class="small">Dates shown to students for courses that need an aptitude test. Leave date and note empty to clear a course. Save all sends every course below.</p>';
  if(!courses.length)h+='<p class="small">Course data not loaded yet — reload the page.</p>';
  else{
    h+='<div class="tablewrap"><table><thead><tr><th>Course</th><th>Uni-Codes</th><th>Date</th><th>Note (optional)</th></tr></thead><tbody>'+
    courses.map(c=>{
      const v=values[c.code]||{};
      return '<tr><td><b>'+esc(c.code)+'</b> '+esc(c.name)+'</td><td>'+esc(c.uniCodes.join(', '))+'</td>'+
      '<td><input id="apt-date-'+esc(c.code)+'" data-apt-date="'+esc(c.code)+'" type="date" value="'+esc(v.date||'')+'"></td>'+
      '<td><input id="apt-note-'+esc(c.code)+'" data-apt-note="'+esc(c.code)+'" value="'+esc(v.note||'')+'" placeholder="e.g. Bring NIC"></td></tr>';
    }).join('')+'</tbody></table></div>';
  }
  h+='<div class="btnrow"><button type="button" class="btn" data-action="save-aptitude"'+(busy||!courses.length?' disabled':'')+'>'+
    (busy?'<span class="spinner"></span> Saving…':'Save all aptitude dates')+'</button></div>'+
    '<p class="small" id="apt-msg"></p></section>';
  return h;
}
function deadlineHtml(){
  const saved=dashboard.deadline||{date:'',label:''};
  const v=deadlineDraft||saved;
  let h='<section class="card"><h2>Application deadline</h2>';
  if(saved.date)h+='<div class="okbox">Current deadline: <b>'+esc(saved.date)+'</b>'+
    (saved.label?' — '+esc(saved.label):'')+'</div>';
  else h+='<p class="small">No deadline set. Students will not see a deadline banner.</p>';
  h+='<div class="grid"><div><label for="deadline-date">Deadline date</label>'+
  '<input id="deadline-date" type="date" value="'+esc(v.date||'')+'"></div>'+
  '<div><label for="deadline-label">Label (optional)</label>'+
  '<input id="deadline-label" value="'+esc(v.label||'')+'" placeholder="e.g. UGC application closing date"></div></div>'+
  '<div class="btnrow"><button type="button" class="btn" data-action="save-deadline"'+(busy?' disabled':'')+'>'+
  (busy?'<span class="spinner"></span> Saving…':'Save deadline')+'</button>'+
  '<button type="button" class="btn danger" data-action="clear-deadline"'+(busy?' disabled':'')+'>Clear deadline</button></div>'+
  '<p class="small" id="deadline-msg"></p></section>';
  return h;
}
function segmentsHtml(allStudents,filtered){
  const seg=segmentCounts(allStudents);
  let h='<section class="card"><h2>Message segments</h2>'+
  '<p class="small">Counts are for all '+seg.total+' students. Quick filters set the Students filter above; '+
  '<b>Copy WhatsApp numbers</b> and the .vcf export copy/export only the students matching the current filter ('+filtered.length+' now).</p>'+
  '<h3>By follow-up status</h3><div class="btnrow">'+
  '<button type="button" class="btn ghost" data-action="segment" data-status="" data-guidance="">All ('+seg.total+')</button>'+
  STATUSES.map(st=>'<button type="button" class="btn ghost" data-action="segment" data-status="'+st+'" data-guidance="">'+st+' ('+(seg.byStatus[st]||0)+')</button>').join('')+
  '</div><h3>Guidance</h3><div class="btnrow">'+
  '<button type="button" class="btn ghost" data-action="segment" data-status="" data-guidance="requested">Guidance requested ('+seg.guidanceRequested+')</button>'+
  '<button type="button" class="btn ghost" data-action="segment" data-status="" data-guidance="pending">Guidance pending / not handled ('+seg.guidancePending+')</button>'+
  '</div><h3>By stream</h3><div class="btnrow">'+
  (seg.byStream.length?seg.byStream.map(r=>'<button type="button" class="btn ghost" data-action="segment-stream" data-stream="'+esc(r.key)+'">'+esc(r.label)+' ('+r.count+')</button>').join(''):'<span class="small">No data yet.</span>')+
  '</div><h3>By district</h3><p class="small" style="font-size:.95rem;color:var(--ink)">'+
  (seg.byDistrict.length?seg.byDistrict.map(r=>esc(r.label)+' ('+r.count+')').join(' · '):'No data yet.')+'</p>'+
  '<h3>Message templates (copy and paste — nothing is sent automatically)</h3>'+
  '<p class="small">Replace {name} with the student name and {deadline} with the deadline date before sending.</p>';
  messageTemplates().forEach((t,i)=>{
    h+='<label for="tpl-'+i+'">'+esc(t.lang)+' — '+esc(t.label)+'</label>'+
    '<textarea id="tpl-'+i+'" readonly rows="3">'+esc(t.text)+'</textarea>'+
    '<div class="btnrow"><button type="button" class="btn ghost" data-action="copy-template" data-idx="'+i+'">Copy template</button></div>';
  });
  return h+'</section>';
}
function backupHtml(){
  const last=dashboard.backupLast||'';
  const due=backupDue(last,Date.now());
  let h='<section class="card"><h2>Sheet backup</h2>';
  if(due)h+='<div class="warnbox"><b>Backup reminder:</b> '+
    (last?'last backup was marked done on '+esc(fmtDate(last))+', more than 7 days ago.'
         :'no backup has been marked done yet.')+
    ' Your Google Sheet holds all student data — make a copy now.</div>';
  else h+='<div class="okbox">Last backup marked done: '+esc(fmtDate(last))+'. Next reminder after 7 days.</div>';
  h+='<div class="btnrow"><button type="button" class="btn ghost" data-action="backup-guide">'+
    (showBackupGuide?'Hide backup guide':'Backup guide')+'</button>'+
    '<button type="button" class="btn" data-action="backup-done"'+(busy?' disabled':'')+'>'+
    (busy?'<span class="spinner"></span> Saving…':'Mark backup done')+'</button></div>';
  if(showBackupGuide){
    h+='<ol class="small" style="font-size:.95rem;color:var(--ink)">'+
    '<li>Open your private Google Sheet (UGC Course Guide Students).</li>'+
    '<li>Click <b>File → Make a copy</b>.</li>'+
    '<li>Name it with today’s date, e.g. <b>UGC Course Guide Students — backup '+new Date().toISOString().slice(0,10)+'</b>.</li>'+
    '<li>Keep the copy <b>private</b> — do not share it; it contains student WhatsApp numbers.</li>'+
    '<li>Come back here and tap <b>Mark backup done</b>.</li></ol>'+
    '<p class="small">Honest note: this is a reminder + guide only. The copy itself is made by you in Google Sheets — the website cannot copy your Sheet for you.</p>';
  }
  return h+'</section>';
}
function renderDashboard(){
  const tot=dashboard.totals||{};
  const allStudents=dashboard.students||[];
  const students=filteredStudents();
  const streams=[...new Set(allStudents.map(s=>s.stream).filter(Boolean))];
  const districts=[...new Set(allStudents.map(s=>s.district).filter(Boolean))].sort();
  const dailyNew=dashboard.dailyNewStudents&&dashboard.dailyNewStudents.length
    ?dashboard.dailyNewStudents:dailyNewStudents(allStudents,Date.now());
  let h=header()+'<main class="wrap">'+banner();
  if(adminMsg)h+='<div class="okbox">'+esc(adminMsg)+'</div>';
  h+='<section class="card"><h2>Dashboard</h2><div class="stats">'+
  '<div class="stat"><b>'+(tot.visitors||0)+'</b>Total visits</div>'+
  '<div class="stat"><b>'+(tot.uniqueVisitors||0)+'</b>Unique visitors</div>'+
  '<div class="stat"><b>'+(tot.repeatVisitors||0)+'</b>Repeat visitors</div>'+
  '<div class="stat"><b>'+(tot.studentsSaved||0)+'</b>Students who saved data</div>'+
  '<div class="stat"><b>'+(tot.savedData!=null?tot.savedData:(tot.studentsSaved||0))+'</b>Total saved-data records</div></div>'+
  '<div class="btnrow"><button type="button" class="btn ghost" data-action="refresh"'+(busy?' disabled':'')+'>'+(busy?'<span class="spinner dark"></span> Refreshing…':'Refresh now')+'</button>'+
  '<label class="toggle" style="margin:0"><input type="checkbox" data-action-change="auto"'+(autoRefresh?' checked':'')+'> Auto-refresh 30s</label>'+
  (lastUpdated?'<span class="small">Last updated '+esc(lastUpdated)+'</span>':'')+'</div>'+
  chartHtml('Daily visits — last 14 days',dashboard.daily)+
  chartHtml('Daily NEW students — last 14 days (by first seen)',dailyNew)+
  '</section>';
  h+=backupHtml();
  /* reports */
  const most=aggregateMostSelected(allStudents,DATA);
  const demandAll=aggregateDemand(allStudents,DATA);
  const dq=filter.demandQ.toLowerCase();
  const demand=dq?demandAll.filter(r=>(r.unicode+' '+r.course+' '+r.university).toLowerCase().indexOf(dq)>=0):demandAll;
  h+='<section class="card"><h2>Reports</h2>'+
  hbarHtml('Students by stream',aggregateCounts(allStudents,'stream',k=>STREAM_LABEL[k]||k))+
  hbarHtml('Students by district',aggregateCounts(allStudents,'district'))+
  '<h3>Most-selected courses (preference lists)</h3>';
  if(!most.length)h+='<p class="small">No preference lists saved yet.</p>';
  else{
    const maxM=Math.max(1,...most.map(r=>r.count));
    h+='<div class="tablewrap"><table><thead><tr><th>#</th><th>Uni-Code</th><th>Course</th><th>University</th><th>Students</th><th>% with prefs</th><th></th></tr></thead><tbody>'+
    most.slice(0,25).map((r,i)=>'<tr><td>'+(i+1)+'</td><td><b>'+esc(r.unicode)+'</b></td><td>'+esc(r.course)+'</td><td>'+esc(r.university)+'</td><td>'+r.count+'</td><td>'+r.pct+'%</td>'+
      '<td><span class="hbar-track" style="min-width:70px"><span class="hbar-fill" style="width:'+Math.round(r.count/maxM*100)+'%"></span></span></td></tr>').join('')+
    '</tbody></table></div>';
  }
  h+='<h3>Course demand — eligible students per course</h3>'+
  '<label for="demand-q">Search Uni-Code, course or university</label>'+
  '<input id="demand-q" data-filter="demandQ" value="'+esc(filter.demandQ)+'" placeholder="e.g. 001A or Medicine">';
  if(!demandAll.length)h+='<p class="small">No eligible-course data yet. It appears after students save a completed check page with the updated website files.</p>';
  else if(!demand.length)h+='<p class="small">No course matches that search.</p>';
  else{
    const maxD=Math.max(1,...demand.map(r=>r.count));
    h+='<div class="tablewrap"><table><thead><tr><th>#</th><th>Uni-Code</th><th>Course</th><th>University</th><th>Eligible students</th><th></th></tr></thead><tbody>'+
    demand.slice(0,50).map((r,i)=>'<tr><td>'+(i+1)+'</td><td><b>'+esc(r.unicode)+'</b></td><td>'+esc(r.course)+'</td><td>'+esc(r.university)+'</td><td>'+r.count+'</td>'+
      '<td><span class="hbar-track" style="min-width:70px"><span class="hbar-fill" style="width:'+Math.round(r.count/maxD*100)+'%"></span></span></td></tr>').join('')+
    '</tbody></table></div>'+(demand.length>50?'<p class="small">Showing top 50 of '+demand.length+'. Search to narrow.</p>':'');
  }
  h+='</section>';
  /* students */
  h+='<section class="card"><h2>Students ('+students.length+' of '+allStudents.length+')</h2>'+
  '<div class="grid"><div><label for="s-q">Search name, WhatsApp, index, district</label><input id="s-q" data-filter="q" value="'+esc(filter.q)+'"></div>'+
  '<div><label for="s-stream">Stream</label><select id="s-stream" data-filter="stream"><option value="">All streams</option>'+
  streams.map(s=>'<option value="'+esc(s)+'"'+(filter.stream===s?' selected':'')+'>'+esc(STREAM_LABEL[s]||s)+'</option>').join('')+'</select></div>'+
  '<div><label for="s-district">District</label><select id="s-district" data-filter="district"><option value="">All districts</option>'+
  districts.map(d=>'<option value="'+esc(d)+'"'+(filter.district===d?' selected':'')+'>'+esc(d)+'</option>').join('')+'</select></div>'+
  '<div><label for="s-status">Follow-up status</label><select id="s-status" data-filter="status"><option value="">All statuses</option>'+
  STATUSES.map(s=>'<option value="'+s+'"'+(filter.status===s?' selected':'')+'>'+s+'</option>').join('')+'</select></div>'+
  '<div><label for="s-guidance">Guidance</label><select id="s-guidance" data-filter="guidance">'+
  '<option value=""'+(filter.guidance===''?' selected':'')+'>All</option>'+
  '<option value="requested"'+(filter.guidance==='requested'?' selected':'')+'>Guidance requested</option>'+
  '<option value="pending"'+(filter.guidance==='pending'?' selected':'')+'>Not handled</option></select></div>'+
  '<div><label for="s-zmin">Z-score minimum</label><input id="s-zmin" data-filter="zMin" type="number" step="0.0001" inputmode="decimal" value="'+esc(filter.zMin)+'" placeholder="e.g. 1.5000"></div>'+
  '<div><label for="s-zmax">Z-score maximum</label><input id="s-zmax" data-filter="zMax" type="number" step="0.0001" inputmode="decimal" value="'+esc(filter.zMax)+'" placeholder="e.g. 2.5000"></div>'+
  '<div><label for="s-minsafe">Minimum Safe courses</label><input id="s-minsafe" data-filter="minSafe" type="number" step="1" min="0" inputmode="numeric" value="'+esc(filter.minSafe)+'" placeholder="e.g. 5"></div></div>'+
  '<div class="btnrow"><button type="button" class="btn ghost" data-action="export-csv">Export students CSV</button>'+
  '<button type="button" class="btn ghost" data-action="copy-numbers">Copy WhatsApp numbers (current filter)</button>'+
  '<button type="button" class="btn ghost" data-action="export-vcf">Export contacts .vcf (current filter)</button>'+
  '<button type="button" class="btn ghost" data-action="export-prefs-csv"'+(exportBusy?' disabled':'')+'>'+(exportBusy?'<span class="spinner dark"></span> Generating…':'Export preference lists (Excel CSV)')+'</button>'+
  '<button type="button" class="btn ghost" data-action="export-prefs-pdf"'+(exportBusy?' disabled':'')+'>'+(exportBusy?'<span class="spinner dark"></span> Generating…':'Export preference lists PDF')+'</button></div>'+
  '<p class="small">Copy numbers, .vcf and preference exports use only the students shown by the current filters.</p>';
  if(!students.length)h+='<p>No students match. When a student enters a WhatsApp number and fills the check page, their data appears here.</p>';
  else{
    h+='<div class="tablewrap"><table><thead><tr><th>WhatsApp</th><th>Name</th><th>Index</th><th>Stream</th><th>District</th><th>Z</th><th>Safe</th><th>Status</th><th>Subjects</th><th>Prefs</th><th>Visits</th><th>Last seen</th><th></th></tr></thead><tbody>'+
    students.map(s=>{
      const subs=s.subjects.filter(x=>x.subject).map(x=>x.subject+' '+x.grade).join(', ');
      return '<tr><td>'+esc(s.whatsapp)+'</td><td>'+esc(s.name||'—')+'</td><td>'+esc(s.indexNo||'—')+'</td>'+
      '<td>'+esc(STREAM_LABEL[s.stream]||s.stream||'—')+'</td><td>'+esc(s.district||'—')+'</td><td>'+esc(s.zScore||'—')+'</td>'+
      '<td>'+(s.safeCount==null?'—':s.safeCount)+'</td><td>'+statusBadge(s)+guidanceBadge(s)+'</td>'+
      '<td>'+esc(subs||'—')+'</td><td>'+s.preferenceCount+'</td><td>'+(s.visitCount||0)+'</td>'+
      '<td>'+esc(fmtDate(s.lastSeen))+'</td>'+
      '<td><div class="btnrow" style="margin:0"><a class="btn ghost" href="'+esc(waMessageLink(s))+'" target="_blank" rel="noopener">WhatsApp</a>'+
      '<button type="button" class="btn ghost" data-action="view-student" data-whatsapp="'+esc(s.whatsapp)+'">View</button></div></td></tr>';
    }).join('')+'</tbody></table></div>';
  }
  h+='</section>';
  h+=segmentsHtml(allStudents,students);
  h+=aptitudeHtml();
  h+=deadlineHtml();
  const expiryLocal=dashboard.announcementExpiry?new Date(dashboard.announcementExpiry).toISOString().slice(0,16):'';
  h+='<section class="card"><h2>Announcement</h2>'+
  '<label for="ann-text">Message shown on the student page</label>'+
  '<textarea id="ann-text" placeholder="e.g. Preference list checking class — Saturday 4 pm">'+esc(dashboard.announcement||'')+'</textarea>'+
  '<label for="ann-expiry">Expiry date/time (optional — hides automatically after)</label>'+
  '<input id="ann-expiry" type="datetime-local" value="'+esc(expiryLocal)+'">'+
  '<div class="btnrow"><button type="button" class="btn" data-action="save-ann"'+(busy?' disabled':'')+'>'+(busy?'<span class="spinner"></span> Saving…':'Save announcement')+'</button>'+
  '<button type="button" class="btn danger" data-action="clear-ann"'+(busy?' disabled':'')+'>Clear</button></div>'+
  '<p class="small" id="ann-msg"></p></section>';
  if(selected){
    const s=selected;
    const subs=s.subjects.filter(x=>x.subject).map(x=>x.subject+' '+x.grade).join(', ');
    const prefNames=(s.preferences||[]).map((u,i)=>{
      const info=offeringInfo(u,DATA);
      return (i+1)+'. '+u+' — '+info.course+' — '+info.university;
    }).join('\n');
    h+='<div class="modal-bg"><div class="modal"><h2>'+esc(s.name||s.whatsapp)+'</h2><dl class="kv">'+
    '<dt>WhatsApp</dt><dd>'+esc(s.whatsapp)+'</dd>'+
    '<dt>Index No</dt><dd>'+esc(s.indexNo||'—')+'</dd>'+
    '<dt>Stream</dt><dd>'+esc(STREAM_LABEL[s.stream]||s.stream||'—')+'</dd>'+
    '<dt>District</dt><dd>'+esc(s.district||'—')+'</dd>'+
    '<dt>Z-Score</dt><dd>'+esc(s.zScore||'—')+'</dd>'+
    '<dt>Common General Paper %</dt><dd>'+esc(s.cgp||'—')+'</dd>'+
    '<dt>O/L English / Maths</dt><dd>'+esc(s.olEnglish||'—')+' / '+esc(s.olMaths||'—')+'</dd>'+
    '<dt>Subjects</dt><dd>'+esc(subs||'—')+'</dd>'+
    '<dt>Eligible / Safe / Borderline / High Target</dt><dd>'+
      (s.eligibleCount==null?'—':s.eligibleCount)+' / '+(s.safeCount==null?'—':s.safeCount)+' / '+
      (s.borderlineCount==null?'—':s.borderlineCount)+' / '+(s.dreamCount==null?'—':s.dreamCount)+'</dd>'+
    '<dt>Language</dt><dd>'+esc(s.language||'—')+'</dd>'+
    '<dt>First seen</dt><dd>'+esc(fmtDate(s.firstSeen))+'</dd>'+
    '<dt>Last seen</dt><dd>'+esc(fmtDate(s.lastSeen))+'</dd>'+
    '<dt>Visit count</dt><dd>'+(s.visitCount||0)+'</dd>'+
    '<dt>Save count</dt><dd>'+s.saveCount+'</dd>'+
    '<dt>Preference list ('+s.preferenceCount+')</dt><dd style="white-space:pre-line">'+esc(prefNames||'—')+'</dd>'+
    '<dt>Guidance requested</dt><dd>'+(s.guidanceRequested?('Yes — '+esc(fmtDate(s.guidanceRequestedAt))):'No')+'</dd>'+
    (s.guidanceRequested?'<dt>Guidance note</dt><dd style="white-space:pre-line">'+esc(s.guidanceNote||'—')+'</dd>'+
    '<dt>Guidance handled</dt><dd>'+(s.guidanceHandled?'Yes':'No — pending')+'</dd>':'')+'</dl>'+
    '<label for="admin-note">Admin note (only you see this)</label>'+
    '<textarea id="admin-note" placeholder="e.g. Called 24 Dec — guided preference order">'+esc(s.adminNote||'')+'</textarea>'+
    '<label for="follow-status">Follow-up status</label>'+
    '<select id="follow-status">'+STATUSES.map(x=>'<option value="'+x+'"'+((s.followUpStatus||'New')===x?' selected':'')+'>'+x+'</option>').join('')+'</select>'+
    '<p class="small" id="student-admin-msg"></p>'+
    '<div class="btnrow"><button type="button" class="btn" data-action="save-student-admin"'+(busy?' disabled':'')+'>'+(busy?'<span class="spinner"></span> Saving…':'Save note + status')+'</button>'+
    '<a class="btn ghost" href="'+esc(waMessageLink(s))+'" target="_blank" rel="noopener">WhatsApp message</a>'+
    (s.guidanceRequested?'<button type="button" class="btn ghost" data-action="toggle-guidance"'+(busy?' disabled':'')+'>'+
      (busy?'<span class="spinner dark"></span> Saving…':(s.guidanceHandled?'Reopen guidance':'Mark guidance handled'))+'</button>':'')+
    '<button type="button" class="btn ghost" data-action="close-student">Close</button></div></div></div>';
  }
  h+='<footer>Developed by Rashidh Hanaan (0722060030)</footer></main>';
  app().innerHTML=h;
}
function csvCell(v){return '"'+String(v==null?'':v).replace(/"/g,'""')+'"';}
function downloadBlob(blob,filename){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=filename;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
function exportCsv(){
  const rows=[['WhatsApp','Name','Index No','Stream','District','Z-Score','CGP %','O/L English','O/L Maths','Subjects','Eligible','Safe','Borderline','High Target','Preference Count','Preferences','Follow-up Status','Admin Note','Guidance Requested','Guidance Requested At','Guidance Note','Guidance Handled','Language','First Seen','Last Seen','Visit Count','Save Count']];
  filteredStudents().forEach(s=>{
    rows.push([s.whatsapp,s.name,s.indexNo,STREAM_LABEL[s.stream]||s.stream,s.district,s.zScore,s.cgp,s.olEnglish,s.olMaths,
      s.subjects.filter(x=>x.subject).map(x=>x.subject+' '+x.grade).join(', '),
      s.eligibleCount==null?'':s.eligibleCount,s.safeCount==null?'':s.safeCount,
      s.borderlineCount==null?'':s.borderlineCount,s.dreamCount==null?'':s.dreamCount,
      s.preferenceCount,(s.preferences||[]).join(' '),s.followUpStatus||'New',s.adminNote||'',
      s.guidanceRequested?'YES':'NO',s.guidanceRequestedAt||'',s.guidanceNote||'',s.guidanceHandled?'YES':'NO',
      s.language,s.firstSeen,s.lastSeen,s.visitCount||0,s.saveCount]);
  });
  downloadBlob(new Blob(['\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\n')],{type:'text/csv'}),
    'ugc-guide-students.csv');
}
function exportPrefsCsv(){
  exportBusy=true;renderDashboard();
  setTimeout(()=>{
    const rows=[['WhatsApp','Name','Index No','Stream','District','Z-Score','Preference No','Uni-Code','Course','University']];
    prefExportRows(filteredStudents(),DATA).forEach(r=>{
      rows.push([r.whatsapp,r.name,r.indexNo,r.stream,r.district,r.zScore,r.preference,r.unicode,r.course,r.university]);
    });
    downloadBlob(new Blob(['\ufeff'+rows.map(r=>r.map(csvCell).join(',')).join('\n')],{type:'text/csv'}),
      'ugc-guide-preference-lists.csv');
    exportBusy=false;adminMsg='Preference lists CSV exported ('+(rows.length-1)+' preferences).';renderDashboard();
  },30);
}
function exportPrefsPdf(){
  exportBusy=true;renderDashboard();
  setTimeout(()=>{
    const students=filteredStudents();
    downloadBlob(buildPrefsPdf(students,DATA),'ugc-guide-preference-lists.pdf');
    exportBusy=false;adminMsg='Preference lists PDF exported ('+students.length+' students).';renderDashboard();
  },30);
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');if(!el)return;
  const action=el.dataset.action;
  if(action==='set-pin')submitPin('set');
  else if(action==='login')submitPin('login');
  else if(action==='refresh'){adminMsg='';loadDashboard();}
  else if(action==='export-csv')exportCsv();
  else if(action==='export-prefs-csv')exportPrefsCsv();
  else if(action==='export-prefs-pdf')exportPrefsPdf();
  else if(action==='copy-numbers'){
    const list=filteredStudents();
    const nums=list.map(s=>s.whatsapp).join('\n');
    if(navigator.clipboard)navigator.clipboard.writeText(nums);
    el.textContent='Copied '+list.length+' (current filter) ✓';
    setTimeout(()=>{el.textContent='Copy WhatsApp numbers (current filter)';},2000);
  }
  else if(action==='export-vcf'){
    const list=filteredStudents();
    downloadBlob(new Blob([buildVCard(list)],{type:'text/vcard;charset=utf-8'}),
      'ugc-guide-students.vcf');
    adminMsg='Contacts .vcf exported ('+list.length+' students, current filter).';renderDashboard();
  }
  else if(action==='segment'){
    filter.status=el.dataset.status||'';filter.guidance=el.dataset.guidance||'';
    adminMsg='';renderDashboard();
  }
  else if(action==='segment-stream'){
    filter.stream=el.dataset.stream||'';adminMsg='';renderDashboard();
  }
  else if(action==='copy-template'){
    const ta=document.getElementById('tpl-'+el.dataset.idx);
    if(ta&&navigator.clipboard)navigator.clipboard.writeText(ta.value);
    el.textContent='Copied ✓';setTimeout(()=>{el.textContent='Copy template';},2000);
  }
  else if(action==='toggle-guidance'&&selected){
    const target=selected.whatsapp,handled=!selected.guidanceHandled;
    busy=true;renderDashboard();
    post({action:'setGuidanceHandled',pin:pin,whatsapp:target,handled:handled}).then(r=>{
      busy=false;
      if(r&&r.ok){
        (dashboard.students||[]).forEach(x=>{if(x.whatsapp===target)x.guidanceHandled=r.guidanceHandled;});
        if(selected&&selected.whatsapp===target)selected.guidanceHandled=r.guidanceHandled;
        renderDashboard();
        const m=document.getElementById('student-admin-msg');
        if(m)m.textContent=r.guidanceHandled?'Guidance marked handled ✓':'Guidance reopened ✓';
      }else{
        renderDashboard();
        const m=document.getElementById('student-admin-msg');
        if(m)m.textContent='Could not save: '+((r&&r.error)||'unknown error')+
          ' (update backend Code.gs and deploy a new version).';
      }
    }).catch(()=>{busy=false;renderDashboard();});
  }
  else if(action==='save-aptitude'){
    const payload={};
    aptitudeCourses(DATA).forEach(c=>{
      const d=document.getElementById('apt-date-'+c.code);
      const n=document.getElementById('apt-note-'+c.code);
      payload[c.code]={date:d?d.value:'',note:n?n.value.trim():''};
    });
    aptDraft=payload;busy=true;renderDashboard();
    post({action:'setAptitudeDates',pin:pin,aptitudeDates:payload}).then(r=>{
      busy=false;
      if(r&&r.ok){dashboard.aptitudeDates=r.aptitudeDates||{};aptDraft=null;adminMsg='Aptitude test dates saved ✓';}
      else adminMsg='Could not save aptitude dates: '+((r&&r.error)||'unknown error')+
        ' (update backend Code.gs and deploy a new version).';
      renderDashboard();
    }).catch(()=>{busy=false;adminMsg='Backend did not respond.';renderDashboard();});
  }
  else if(action==='save-deadline'||action==='clear-deadline'){
    const payload=action==='clear-deadline'?{date:'',label:''}:
      {date:(document.getElementById('deadline-date')||{}).value||'',
       label:((document.getElementById('deadline-label')||{}).value||'').trim()};
    deadlineDraft=payload;busy=true;renderDashboard();
    post({action:'setDeadline',pin:pin,deadline:payload}).then(r=>{
      busy=false;
      if(r&&r.ok){dashboard.deadline=r.deadline||payload;deadlineDraft=null;
        adminMsg=payload.date?'Deadline saved ✓':'Deadline cleared ✓';}
      else adminMsg='Could not save deadline: '+((r&&r.error)||'unknown error')+
        ' (update backend Code.gs and deploy a new version).';
      renderDashboard();
    }).catch(()=>{busy=false;adminMsg='Backend did not respond.';renderDashboard();});
  }
  else if(action==='view-student'){
    selected=(dashboard.students||[]).find(s=>s.whatsapp===el.dataset.whatsapp)||null;
    adminMsg='';renderDashboard();
  }
  else if(action==='close-student'){selected=null;renderDashboard();}
  else if(action==='backup-guide'){showBackupGuide=!showBackupGuide;renderDashboard();}
  else if(action==='backup-done'){
    busy=true;renderDashboard();
    post({action:'setBackupDone',pin:pin}).then(r=>{
      busy=false;
      if(r&&r.ok){dashboard.backupLast=r.backupLast;adminMsg='Backup marked done ✓';}
      else adminMsg='Could not save backup date: '+((r&&r.error)||'unknown error')+
        ' (update backend Code.gs to v1.1 and deploy a new version).';
      renderDashboard();
    }).catch(()=>{busy=false;adminMsg='Backend did not respond.';renderDashboard();});
  }
  else if(action==='save-student-admin'&&selected){
    const note=document.getElementById('admin-note').value;
    const status=document.getElementById('follow-status').value;
    const target=selected.whatsapp;
    busy=true;renderDashboard();
    post({action:'setStudentAdmin',pin:pin,whatsapp:target,adminNote:note,followUpStatus:status})
    .then(r=>{
      busy=false;
      if(r&&r.ok){
        (dashboard.students||[]).forEach(s=>{
          if(s.whatsapp===target){s.adminNote=r.adminNote;s.followUpStatus=r.followUpStatus;}
        });
        if(selected&&selected.whatsapp===target){
          selected.adminNote=r.adminNote;selected.followUpStatus=r.followUpStatus;
        }
        renderDashboard();
        const m=document.getElementById('student-admin-msg');
        if(m)m.textContent='Note + status saved ✓ (student saves will not overwrite them)';
      }else{
        renderDashboard();
        const m=document.getElementById('student-admin-msg');
        if(m)m.textContent='Could not save: '+((r&&r.error)||'unknown error')+
          ' (update backend Code.gs to v1.1 and deploy a new version).';
      }
    }).catch(()=>{busy=false;renderDashboard();});
  }
  else if(action==='save-ann'||action==='clear-ann'){
    const text=action==='clear-ann'?'':document.getElementById('ann-text').value.trim();
    const expRaw=action==='clear-ann'?'':document.getElementById('ann-expiry').value;
    const expiry=expRaw?new Date(expRaw).toISOString():'';
    busy=true;renderDashboard();
    post({action:'setAnnouncement',pin:pin,announcement:text,announcementExpiry:expiry}).then(r=>{
      busy=false;
      if(r&&r.ok){dashboard.announcement=text;dashboard.announcementExpiry=expiry;renderDashboard();
        const m=document.getElementById('ann-msg');if(m)m.textContent='Announcement saved ✓';}
      else{renderDashboard();const m=document.getElementById('ann-msg');if(m)m.textContent='Could not save: '+((r&&r.error)||'unknown error');}
    }).catch(()=>{busy=false;renderDashboard();});
  }
});
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset&&(el.dataset.aptDate||el.dataset.aptNote)){
    if(!aptDraft)aptDraft=JSON.parse(JSON.stringify((dashboard&&dashboard.aptitudeDates)||{}));
    const code=el.dataset.aptDate||el.dataset.aptNote;
    if(!aptDraft[code])aptDraft[code]={date:'',note:''};
    if(el.dataset.aptDate)aptDraft[code].date=el.value;else aptDraft[code].note=el.value;
    return;
  }
  if(el.id==='deadline-date'||el.id==='deadline-label'){
    if(!deadlineDraft)deadlineDraft=Object.assign({},(dashboard&&dashboard.deadline)||{date:'',label:''});
    if(el.id==='deadline-date')deadlineDraft.date=el.value;else deadlineDraft.label=el.value;
    return;
  }
  if(!el.dataset||!el.dataset.filter)return;
  const k=el.dataset.filter;
  if(['q','demandQ','zMin','zMax','minSafe'].indexOf(k)<0)return;
  filter[k]=el.value;
  const pos=el.selectionStart,id=el.id;
  renderDashboard();
  const inp=document.getElementById(id);
  if(inp){inp.focus();try{inp.setSelectionRange(pos,pos);}catch(err){}}
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset&&el.dataset.actionChange==='auto'){autoRefresh=el.checked;scheduleRefresh();}
  else if(el.dataset&&el.dataset.filter&&['stream','district','status','guidance'].indexOf(el.dataset.filter)>=0){
    filter[el.dataset.filter]=el.value;renderDashboard();
  }
});
Promise.all([
  fetch('data/config.json').then(r=>r.json()).catch(()=>({})),
  fetch('data/data.json').then(r=>r.json()).catch(()=>null)
]).then(([c,data])=>{
  CONFIG=c||CONFIG;DATA=data;
  if(!backendUrl()){renderPin('login');return;}
  post({action:'adminStatus'}).then(r=>{
    renderPin(r&&r.hasPin?'login':'set');
  }).catch(()=>renderPin('login','Backend did not respond. Check the URL in data/config.json.'));
});
}
