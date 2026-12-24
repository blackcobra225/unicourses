'use strict';
/* A/L University Course Selection Guide — student page.
   Data: data/data.json (UGC Handbook 2025/2026 + 2025/2026 cutoffs),
   data/translations.json, data/config.json (Google Sheets backend URL).
   No inline event handlers: delegated listeners with data-action only. */

const I18N = {
en:{title:'A/L University Course Selection Guide',source:'UGC Handbook 2025/2026 • Cutoffs 2025/2026',
gateSub:'Enter your WhatsApp number to open the course selection guide. Your entered details are saved so your teacher can guide you.',
waLabel:'WhatsApp number',enter:'Enter',continueAs:'Continue as',another:'Use another number',
gateNote:'Please enter your own WhatsApp number. It is used to save your entered details and preference list.',
waErr:'Please enter a valid WhatsApp number, e.g. 0771234567.',loading:'Loading…',loadErr:'Data could not load. Check internet and reload.',
saving:'Saving…',saved:'Saved',savedDevice:'Saved on this device',
navCheck:'Check',navCourses:'Courses',navList:'My List',navGuide:'Guide',
checkTitle:'Your details',checkIntro:'Enter your A/L stream, subjects, district and Z-score. We will show the university courses you are eligible for.',
name:'Student name (optional)',indexNo:'A/L index number (optional)',stream:'A/L stream',district:'District (where you sat A/L)',
zscore:'Z-score',cgp:'Common General Paper % (optional)',olEng:'O/L English grade (optional)',olMaths:'O/L Mathematics grade (optional)',
select:'— Select —',optional:'— Optional —',subjects:'Your 3 A/L subjects',subject:'Subject',grade:'Grade',
find:'Find my courses',example:'Load example',clearSaved:'Clear saved data',cleared:'Saved data cleared on this device.',
errStream:'Please select your stream.',errDistrict:'Please select your district.',errZ:'Please enter your Z-score.',
errSubjects:'Please select 3 different subjects with grades.',errCgp:'Common General Paper % must be between 0 and 100.',
streams:{arts:'Arts',commerce:'Commerce',biological:'Biological Science',physical:'Physical Science',engineering_technology:'Engineering Technology',biosystems_technology:'Biosystems Technology'},
coursesTitle:'Courses you can apply for',eligibleCount:'Eligible Uni-Codes',safe:'Safe',borderline:'Borderline',dream:'Dream',nqc:'NQC',
aptitudeCount:'Aptitude test needed',cutoff:'2025/2026 cutoff',yourZ:'Your Z-score',difference:'Difference',intake:'Proposed intake',
add:'Add to My List',added:'Added ✓',details:'Details',hideDetails:'Hide details',
eligible:'Eligible',eligibleApt:'Eligible — aptitude test required',checkCond:'Check condition',notEligible:'Not eligible',
aptBadge:'Aptitude / practical test',merit:'All-island merit',pool:'Cutoff pool',
search:'Search course, university or Uni-Code',all:'All',aptitudeFilter:'Aptitude test',checkFilter:'Check condition',
university:'University',allUniversities:'All universities',sort:'Sort',sortBest:'Best chance first',sortLow:'Lowest cutoff',sortAZ:'Course A–Z',sortIntake:'Highest intake',
showMore:'Show more',showIneligible:'Show courses I am not eligible for',noResults:'No courses match. Change the filters, or check your subjects and grades.',
summaryFor:'Results for',reasonStream:'Stream does not match this course',reasonSubject:'Required subject missing or grade too low',reasonPattern:'Grade pattern not satisfied',reasonSpecial:'Special subject condition not satisfied',
minWarn:'University admission needs at least S grades in 3 approved subjects in one sitting. Check your grades — you can still browse courses below.',
cgpWarn:'Common General Paper below 30%: minimum requirement is 30% (see handbook).',
olCheck:'Check O/L requirement',olWarn:'Your O/L grade may be below this course requirement. Check the handbook page.',
handbook:'UGC Handbook 2025/2026',bookEn:'English book',bookTa:'Tamil book',bookSi:'Sinhala book',
reqPage:'Requirement',unicodePage:'Uni-Code list',cutoffPage:'Cutoff table',page:'p.',
section:'Handbook section',reqSummary:'Handbook requirement (English)',otherCond:'Other condition',olReq:'O/L requirement',
nqcNote:'No qualified candidates last year — chance unknown, still can apply if eligible.',
aboveCutoff:'above cutoff',belowCutoff:'below cutoff',
listTitle:'My preference list',listIntro:'UGC tries your preferences in this order. Put the course you truly want first. Maximum 125 preferences.',
listCount:'preferences',listEmpty:'Your list is empty. Add courses from the Courses page.',
moveUp:'Move up',moveDown:'Move down',remove:'Remove',clearAll:'Clear all',confirmClear:'Clear your whole preference list?',
autoArrange:'Auto-arrange: Dream → Borderline → Safe',
autoNote:'Auto-arrange keeps your order inside each group. Remember: true preference order matters most — UGC selects in the order you give.',
warnNoSafe:'Warning: no Safe course in your list. Add some Safe courses as backup.',
warnOnlyDream:'Warning: your list has only Dream courses. Add Borderline and Safe courses too.',
warnAptitude:'Some courses in your list need an aptitude / practical test. You must apply for and pass that test.',
maxReached:'Maximum 125 preferences reached (UGC limit).',
downloadPdf:'Download Preference List PDF',printPage:'Open print page',copyList:'Copy list',whatsappShare:'Share on WhatsApp',copied:'Copied ✓',
guideTitle:'How university selection works',
g1t:'Minimum requirements',g1:'At least S grades in 3 approved subjects in one sitting (maximum 3 attempts), and at least 30% for the Common General Paper.',
g2t:'How places are given',g2:'Up to 40% of places by all-island merit, 55% by district quota, and 5% for educationally disadvantaged districts. Some Arts courses are selected 100% on all-island merit.',
g3t:'Cutoff (minimum Z-score)',g3:'The cutoff is the Z-score of the last student selected last year. It changes every year with demand and results — use it only as a guide.',
g4t:'Apply for the maximum',g4:'Apply for the maximum number of eligible courses (up to 125 preferences), whatever last year’s cutoff was. Marking more Uni-Codes can only help you.',
g5t:'Preference order',g5:'UGC tries your Uni-Codes in the order you give them and selects you for the first one you qualify for. Order cannot be changed after submission, so put your true first choice first.',
g6t:'Aptitude / practical tests',g6:'Some courses select only students who apply for and pass an aptitude or practical test. Check the test page in the handbook and apply on time.',
g7t:'NQC meaning',g7:'NQC = No Qualified Candidates. Nobody qualified from that district last year, so there is no cutoff. If you are eligible, you can still apply.',
g8t:'Your district',g8:'Your district is decided by where you sat the A/L examination, under the rules in the handbook — not simply your home address.',
g9t:'Course requirements',g9:'Each course has A/L subject prerequisites. Check the requirement page shown on every course card before you apply.',
g10t:'Changing preferences',g10:'After submission, preference order can be changed only under the handbook procedure and deadlines. Read that section carefully.',
g11t:'Application procedure',g11:'Apply online through the official UGC admission portal within the given dates, and keep your printed application safely.',
checklist:'Checklist before applying',
checkItems:['Check your stream, subjects and grades are correct','Check O/L requirements for your courses','Apply for aptitude tests where needed','Mark up to 125 preferences in true order','Confirm every Uni-Code in the handbook list','Submit before the closing date and keep the printout'],
sources:'Official sources',handbookEn:'UGC Handbook 2025/2026 — English (PDF)',handbookTa:'UGC Handbook 2025/2026 — Tamil (PDF)',handbookSi:'UGC Handbook 2025/2026 — Sinhala (PDF)',ugcSite:'UGC website',ugcPortal:'UGC admission portal',
refIndex:'Handbook reference index (section → page)',
refNames:{admission_policy:'Admission policy',minimum_requirements:'Minimum requirements',z_score:'Z-score',cutoff_marks:'Cutoff marks',district_determination:'District determination',course_titles:'Course titles by stream',prerequisites:'Subject prerequisites',unicode_system:'Uni-Code system & preferences',assignment_basis:'Assignment basis',change_preference:'Changing preference order',application_procedure:'Application procedure',online_application:'Online application',unicode_list:'Uni-Code list',ol_requirements:'O/L requirements',aptitude_requirements:'Aptitude test requirements',special_provisions:'Special provisions',previous_year_cutoffs:'Previous year cutoffs'},
disclaimer:'Guide only — not the UGC. Confirm every detail in the official UGC handbook and admission portal before applying.',
developedBy:'Developed by Rashidh Hanaan (0722060030)',
pdfTitle:'UGC University Admission — My Preference List',pref:'Preference',course:'Course',chance:'Chance',date:'Date'},
ta:{title:'உயர்தரப் பல்கலைக்கழகப் பாடநெறித் தெரிவு வழிகாட்டி',source:'ப.மா.ஆ. கைநூல் 2025/2026 • வெட்டுப்புள்ளிகள் 2025/2026',
gateSub:'பாடநெறித் தெரிவு வழிகாட்டியைத் திறக்க உங்கள் WhatsApp எண்ணை உள்ளிடவும். நீங்கள் உள்ளிடும் விபரங்கள் சேமிக்கப்படும்; உங்கள் ஆசிரியர் உங்களுக்கு வழிகாட்ட முடியும்.',
waLabel:'WhatsApp எண்',enter:'உள்ளே செல்',continueAs:'இந்த எண்ணுடன் தொடரவும்',another:'வேறு எண்ணைப் பயன்படுத்தவும்',
gateNote:'உங்கள் சொந்த WhatsApp எண்ணை உள்ளிடவும். உங்கள் விபரங்களையும் விருப்பப் பட்டியலையும் சேமிக்க இது பயன்படும்.',
waErr:'சரியான WhatsApp எண்ணை உள்ளிடவும், எ.கா. 0771234567.',loading:'ஏற்றுகிறது…',loadErr:'தரவை ஏற்ற முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் ஏற்றவும்.',
saving:'சேமிக்கிறது…',saved:'சேமிக்கப்பட்டது',savedDevice:'இந்தச் சாதனத்தில் சேமிக்கப்பட்டது',
navCheck:'சரிபார்',navCourses:'பாடநெறிகள்',navList:'என் பட்டியல்',navGuide:'வழிகாட்டி',
checkTitle:'உங்கள் விபரங்கள்',checkIntro:'உங்கள் உயர்தரப் பிரிவு, பாடங்கள், மாவட்டம், Z-புள்ளி ஆகியவற்றை உள்ளிடவும். நீங்கள் தகுதி பெறும் பல்கலைக்கழகப் பாடநெறிகளைக் காட்டுவோம்.',
name:'மாணவர் பெயர் (விருப்பம்)',indexNo:'உயர்தரச் சுட்டெண் (விருப்பம்)',stream:'உயர்தரப் பிரிவு',district:'மாவட்டம் (உயர்தரம் எழுதிய இடம்)',
zscore:'Z-புள்ளி',cgp:'பொது அறிவுப் பத்திரம் % (விருப்பம்)',olEng:'சா/த ஆங்கிலத் தரம் (விருப்பம்)',olMaths:'சா/த கணிதத் தரம் (விருப்பம்)',
select:'— தெரிவு செய்க —',optional:'— விருப்பம் —',subjects:'உங்கள் 3 உயர்தரப் பாடங்கள்',subject:'பாடம்',grade:'தரம்',
find:'என் பாடநெறிகளைக் கண்டறி',example:'எடுத்துக்காட்டை ஏற்று',clearSaved:'சேமித்த தரவை அழி',cleared:'இந்தச் சாதனத்தில் சேமித்த தரவு அழிக்கப்பட்டது.',
errStream:'உங்கள் பிரிவைத் தெரிவு செய்யவும்.',errDistrict:'உங்கள் மாவட்டத்தைத் தெரிவு செய்யவும்.',errZ:'உங்கள் Z-புள்ளியை உள்ளிடவும்.',
errSubjects:'தரங்களுடன் 3 வெவ்வேறு பாடங்களைத் தெரிவு செய்யவும்.',errCgp:'பொது அறிவுப் பத்திரம் % 0–100 இடையில் இருக்க வேண்டும்.',
streams:{arts:'கலைப் பிரிவு',commerce:'வர்த்தகப் பிரிவு',biological:'உயிரியல் விஞ்ஞானப் பிரிவு',physical:'பௌதிக விஞ்ஞானப் பிரிவு',engineering_technology:'பொறியியல் தொழில்நுட்பப் பிரிவு',biosystems_technology:'உயிர்முறைமைத் தொழில்நுட்பப் பிரிவு'},
coursesTitle:'நீங்கள் விண்ணப்பிக்கக்கூடிய பாடநெறிகள்',eligibleCount:'தகுதியான Uni-Code கள்',safe:'பாதுகாப்பானது',borderline:'எல்லையில்',dream:'கனவு',nqc:'NQC',
aptitudeCount:'திறன் பரீட்சை தேவை',cutoff:'2025/2026 வெட்டுப்புள்ளி',yourZ:'உங்கள் Z-புள்ளி',difference:'வித்தியாசம்',intake:'உத்தேச அனுமதி எண்ணிக்கை',
add:'என் பட்டியலில் சேர்',added:'சேர்க்கப்பட்டது ✓',details:'விபரங்கள்',hideDetails:'விபரங்களை மறை',
eligible:'தகுதியானது',eligibleApt:'தகுதியானது — திறன் பரீட்சை தேவை',checkCond:'நிபந்தனையைச் சரிபார்க்கவும்',notEligible:'தகுதியில்லை',
aptBadge:'திறன் / செய்முறைப் பரீட்சை',merit:'அகில இலங்கைத் திறமை',pool:'வெட்டுப்புள்ளிப் பிரிவு',
search:'பாடநெறி, பல்கலைக்கழகம் அல்லது Uni-Code தேடுக',all:'அனைத்தும்',aptitudeFilter:'திறன் பரீட்சை',checkFilter:'நிபந்தனையைச் சரிபார்',
university:'பல்கலைக்கழகம்',allUniversities:'அனைத்துப் பல்கலைக்கழகங்களும்',sort:'வரிசைப்படுத்து',sortBest:'சிறந்த வாய்ப்பு முதலில்',sortLow:'குறைந்த வெட்டுப்புள்ளி',sortAZ:'பாடநெறி A–Z',sortIntake:'அதிக அனுமதி எண்ணிக்கை',
showMore:'மேலும் காட்டு',showIneligible:'நான் தகுதி பெறாத பாடநெறிகளையும் காட்டு',noResults:'பொருந்தும் பாடநெறிகள் இல்லை. வடிப்பான்களை மாற்றவும் அல்லது பாடங்களையும் தரங்களையும் சரிபார்க்கவும்.',
summaryFor:'முடிவுகள்:',reasonStream:'இந்தப் பாடநெறிக்குப் பிரிவு பொருந்தவில்லை',reasonSubject:'தேவையான பாடம் இல்லை அல்லது தரம் குறைவு',reasonPattern:'தர முறை நிறைவேறவில்லை',reasonSpecial:'சிறப்புப் பாட நிபந்தனை நிறைவேறவில்லை',
minWarn:'பல்கலைக்கழக அனுமதிக்கு ஒரே தடவையில் 3 அங்கீகரிக்கப்பட்ட பாடங்களில் குறைந்தது S தரங்கள் தேவை. உங்கள் தரங்களைச் சரிபார்க்கவும் — கீழே பாடநெறிகளைப் பார்க்கலாம்.',
cgpWarn:'பொது அறிவுப் பத்திரம் 30% இற்குக் குறைவு: குறைந்தபட்சத் தேவை 30% (கைநூலைப் பார்க்கவும்).',
olCheck:'சா/த தேவையைச் சரிபார்க்கவும்',olWarn:'உங்கள் சா/த தரம் இந்தப் பாடநெறித் தேவையைவிடக் குறைவாக இருக்கலாம். கைநூல் பக்கத்தைச் சரிபார்க்கவும்.',
handbook:'ப.மா.ஆ. கைநூல் 2025/2026',bookEn:'ஆங்கிலப் புத்தகம்',bookTa:'தமிழ்ப் புத்தகம்',bookSi:'சிங்களப் புத்தகம்',
reqPage:'தேவைகள்',unicodePage:'Uni-Code பட்டியல்',cutoffPage:'வெட்டுப்புள்ளி அட்டவணை',page:'பக்.',
section:'கைநூல் பிரிவு',reqSummary:'கைநூல் தேவை (ஆங்கிலம்)',otherCond:'ஏனைய நிபந்தனை',olReq:'சா/த தேவை',
nqcNote:'கடந்த ஆண்டு தகுதி பெற்றவர்கள் இல்லை — வாய்ப்பு தெரியாது; தகுதி இருந்தால் விண்ணப்பிக்கலாம்.',
aboveCutoff:'வெட்டுப்புள்ளிக்கு மேல்',belowCutoff:'வெட்டுப்புள்ளிக்குக் கீழ்',
listTitle:'என் விருப்பப் பட்டியல்',listIntro:'ப.மா.ஆ. உங்கள் விருப்பங்களை இந்த வரிசையில் முயற்சிக்கும். உண்மையாக விரும்பும் பாடநெறியை முதலில் வைக்கவும். அதிகபட்சம் 125 விருப்பங்கள்.',
listCount:'விருப்பங்கள்',listEmpty:'உங்கள் பட்டியல் காலியாக உள்ளது. பாடநெறிகள் பக்கத்திலிருந்து சேர்க்கவும்.',
moveUp:'மேலே நகர்த்து',moveDown:'கீழே நகர்த்து',remove:'நீக்கு',clearAll:'அனைத்தையும் அழி',confirmClear:'உங்கள் முழு விருப்பப் பட்டியலையும் அழிக்கவா?',
autoArrange:'தானாக வரிசைப்படுத்து: கனவு → எல்லையில் → பாதுகாப்பானது',
autoNote:'ஒவ்வொரு குழுவினுள்ளும் உங்கள் வரிசை அப்படியே இருக்கும். நினைவில் கொள்ளவும்: உண்மையான விருப்ப வரிசையே முக்கியம் — நீங்கள் கொடுக்கும் வரிசையிலேயே தெரிவு நடக்கும்.',
warnNoSafe:'எச்சரிக்கை: உங்கள் பட்டியலில் பாதுகாப்பான பாடநெறி இல்லை. பின்னணியாகச் சில பாதுகாப்பான பாடநெறிகளைச் சேர்க்கவும்.',
warnOnlyDream:'எச்சரிக்கை: உங்கள் பட்டியலில் கனவுப் பாடநெறிகள் மட்டுமே உள்ளன. எல்லையில் மற்றும் பாதுகாப்பான பாடநெறிகளையும் சேர்க்கவும்.',
warnAptitude:'உங்கள் பட்டியலில் சில பாடநெறிகளுக்குத் திறன் / செய்முறைப் பரீட்சை தேவை. அந்தப் பரீட்சைக்கு விண்ணப்பித்துச் சித்தியடைய வேண்டும்.',
maxReached:'அதிகபட்சம் 125 விருப்பங்கள் நிறைந்துவிட்டன (ப.மா.ஆ. வரம்பு).',
downloadPdf:'விருப்பப் பட்டியல் PDF ஐப் பதிவிறக்கு',printPage:'அச்சுப் பக்கத்தைத் திற',copyList:'பட்டியலை நகலெடு',whatsappShare:'WhatsApp இல் பகிர்',copied:'நகலெடுக்கப்பட்டது ✓',
guideTitle:'பல்கலைக்கழகத் தெரிவு எவ்வாறு நடக்கிறது',
g1t:'குறைந்தபட்சத் தேவைகள்',g1:'ஒரே தடவையில் 3 அங்கீகரிக்கப்பட்ட பாடங்களில் குறைந்தது S தரங்கள் (அதிகபட்சம் 3 முயற்சிகள்), பொது அறிவுப் பத்திரத்தில் குறைந்தது 30%.',
g2t:'இடங்கள் எவ்வாறு வழங்கப்படும்',g2:'இடங்களில் 40% வரை அகில இலங்கைத் திறமையாலும், 55% மாவட்ட ஒதுக்கீட்டாலும், 5% கல்வியில் பின்தங்கிய மாவட்டங்களுக்கும் வழங்கப்படும். சில கலைப் பாடநெறிகள் 100% அகில இலங்கைத் திறமையால் தெரிவு செய்யப்படும்.',
g3t:'வெட்டுப்புள்ளி (குறைந்தபட்ச Z-புள்ளி)',g3:'வெட்டுப்புள்ளி என்பது கடந்த ஆண்டு இறுதியாகத் தெரிவான மாணவரின் Z-புள்ளி. கேள்வி மற்றும் பெறுபேறுகளால் ஒவ்வோர் ஆண்டும் மாறும் — வழிகாட்டியாக மட்டும் பயன்படுத்தவும்.',
g4t:'அதிகபட்சமாக விண்ணப்பிக்கவும்',g4:'கடந்த ஆண்டு வெட்டுப்புள்ளி எதுவாக இருந்தாலும், தகுதியான அதிகபட்சப் பாடநெறிகளுக்கு (125 விருப்பங்கள் வரை) விண்ணப்பிக்கவும். அதிக Uni-Code களைக் குறிப்பது உங்களுக்கு உதவியே செய்யும்.',
g5t:'விருப்ப வரிசை',g5:'நீங்கள் கொடுக்கும் வரிசையில் Uni-Code களை முயற்சித்து, நீங்கள் தகுதி பெறும் முதலாவதற்குத் தெரிவு செய்யப்படுவீர்கள். சமர்ப்பித்த பின் வரிசையை மாற்ற முடியாது; உண்மையான முதல் தெரிவை முதலில் வைக்கவும்.',
g6t:'திறன் / செய்முறைப் பரீட்சைகள்',g6:'சில பாடநெறிகள் திறன் அல்லது செய்முறைப் பரீட்சைக்கு விண்ணப்பித்துச் சித்தியடைந்தவர்களை மட்டும் தெரிவு செய்யும். கைநூலில் பரீட்சைப் பக்கத்தைச் சரிபார்த்து உரிய நேரத்தில் விண்ணப்பிக்கவும்.',
g7t:'NQC இன் பொருள்',g7:'NQC = தகுதி பெற்றவர்கள் இல்லை. கடந்த ஆண்டு அந்த மாவட்டத்திலிருந்து யாரும் தகுதி பெறவில்லை; எனவே வெட்டுப்புள்ளி இல்லை. தகுதி இருந்தால் விண்ணப்பிக்கலாம்.',
g8t:'உங்கள் மாவட்டம்',g8:'உங்கள் மாவட்டம், கைநூல் விதிகளின்படி நீங்கள் உயர்தரப் பரீட்சை எழுதிய இடத்தால் தீர்மானிக்கப்படும் — வீட்டு முகவரியால் மட்டும் அல்ல.',
g9t:'பாடநெறித் தேவைகள்',g9:'ஒவ்வொரு பாடநெறிக்கும் உயர்தரப் பாட முன்தேவைகள் உள்ளன. விண்ணப்பிக்கும் முன் ஒவ்வொரு பாடநெறி அட்டையிலும் காட்டப்படும் தேவைப் பக்கத்தைச் சரிபார்க்கவும்.',
g10t:'விருப்பங்களை மாற்றுதல்',g10:'சமர்ப்பித்த பின், கைநூல் நடைமுறை மற்றும் காலக்கெடுவின் கீழ் மட்டுமே விருப்ப வரிசையை மாற்றலாம். அந்தப் பிரிவைக் கவனமாகப் படிக்கவும்.',
g11t:'விண்ணப்ப நடைமுறை',g11:'கொடுக்கப்பட்ட திகதிகளுக்குள் உத்தியோகபூர்வ ப.மா.ஆ. அனுமதி இணையதளம் வழியாக இணையத்தில் விண்ணப்பித்து, அச்சிட்ட விண்ணப்பத்தைப் பாதுகாப்பாக வைத்திருக்கவும்.',
checklist:'விண்ணப்பிக்கும் முன் சரிபார்ப்புப் பட்டியல்',
checkItems:['உங்கள் பிரிவு, பாடங்கள், தரங்கள் சரியானவையா எனச் சரிபார்க்கவும்','உங்கள் பாடநெறிகளுக்கான சா/த தேவைகளைச் சரிபார்க்கவும்','தேவையான இடங்களில் திறன் பரீட்சைகளுக்கு விண்ணப்பிக்கவும்','உண்மையான வரிசையில் 125 விருப்பங்கள் வரை குறிக்கவும்','ஒவ்வொரு Uni-Code ஐயும் கைநூல் பட்டியலில் உறுதிப்படுத்தவும்','இறுதித் திகதிக்கு முன் சமர்ப்பித்து அச்சுப் பிரதியை வைத்திருக்கவும்'],
sources:'உத்தியோகபூர்வ மூலங்கள்',handbookEn:'ப.மா.ஆ. கைநூல் 2025/2026 — ஆங்கிலம் (PDF)',handbookTa:'ப.மா.ஆ. கைநூல் 2025/2026 — தமிழ் (PDF)',handbookSi:'ப.மா.ஆ. கைநூல் 2025/2026 — சிங்களம் (PDF)',ugcSite:'ப.மா.ஆ. இணையதளம்',ugcPortal:'ப.மா.ஆ. அனுமதி இணையதளம்',
refIndex:'கைநூல் குறிப்பு அட்டவணை (பிரிவு → பக்கம்)',
refNames:{admission_policy:'அனுமதிக் கொள்கை',minimum_requirements:'குறைந்தபட்சத் தேவைகள்',z_score:'Z-புள்ளி',cutoff_marks:'வெட்டுப்புள்ளிகள்',district_determination:'மாவட்டம் தீர்மானித்தல்',course_titles:'பிரிவு வாரியான பாடநெறிப் பெயர்கள்',prerequisites:'பாட முன்தேவைகள்',unicode_system:'Uni-Code முறைமை மற்றும் விருப்பங்கள்',assignment_basis:'ஒதுக்கீட்டு அடிப்படை',change_preference:'விருப்ப வரிசையை மாற்றுதல்',application_procedure:'விண்ணப்ப நடைமுறை',online_application:'இணைய விண்ணப்பம்',unicode_list:'Uni-Code பட்டியல்',ol_requirements:'சா/த தேவைகள்',aptitude_requirements:'திறன் பரீட்சைத் தேவைகள்',special_provisions:'சிறப்பு ஏற்பாடுகள்',previous_year_cutoffs:'கடந்த ஆண்டு வெட்டுப்புள்ளிகள்'},
disclaimer:'இது வழிகாட்டி மட்டுமே — ப.மா.ஆ. அல்ல. விண்ணப்பிக்கும் முன் ஒவ்வொரு விபரத்தையும் உத்தியோகபூர்வ கைநூலிலும் அனுமதி இணையதளத்திலும் உறுதிப்படுத்தவும்.',
developedBy:'Developed by Rashidh Hanaan (0722060030)',
pdfTitle:'UGC University Admission — My Preference List',pref:'Preference',course:'Course',chance:'Chance',date:'Date'},
si:{title:'උසස් පෙළ විශ්වවිද්‍යාල පාඨමාලා තේරීමේ මාර්ගෝපදේශය',source:'වි.ප්‍ර.කො. අත්පොත 2025/2026 • කඩඉම් ලකුණු 2025/2026',
gateSub:'පාඨමාලා තේරීමේ මාර්ගෝපදේශය විවෘත කිරීමට ඔබේ WhatsApp අංකය ඇතුළත් කරන්න. ඔබ ඇතුළත් කරන විස්තර සුරැකෙන අතර ඔබේ ගුරුතුමාට ඔබට මඟ පෙන්විය හැක.',
waLabel:'WhatsApp අංකය',enter:'ඇතුළු වන්න',continueAs:'මෙම අංකයෙන් ඉදිරියට යන්න',another:'වෙනත් අංකයක් භාවිත කරන්න',
gateNote:'ඔබේම WhatsApp අංකය ඇතුළත් කරන්න. ඔබේ විස්තර සහ කැමැත්ත ලැයිස්තුව සුරැකීමට එය භාවිත වේ.',
waErr:'වලංගු WhatsApp අංකයක් ඇතුළත් කරන්න, උදා. 0771234567.',loading:'පූරණය වෙමින්…',loadErr:'දත්ත පූරණය කළ නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කර නැවත පූරණය කරන්න.',
saving:'සුරකිමින්…',saved:'සුරැකුණි',savedDevice:'මෙම උපාංගයේ සුරැකුණි',
navCheck:'පරීක්ෂා කරන්න',navCourses:'පාඨමාලා',navList:'මගේ ලැයිස්තුව',navGuide:'මාර්ගෝපදේශය',
checkTitle:'ඔබේ විස්තර',checkIntro:'ඔබේ උසස් පෙළ ධාරාව, විෂයන්, දිස්ත්‍රික්කය සහ Z-ලකුණ ඇතුළත් කරන්න. ඔබ සුදුසුකම් ලබන විශ්වවිද්‍යාල පාඨමාලා අපි පෙන්වන්නෙමු.',
name:'ශිෂ්‍ය නම (අත්‍යවශ්‍ය නොවේ)',indexNo:'උසස් පෙළ විභාග අංකය (අත්‍යවශ්‍ය නොවේ)',stream:'උසස් පෙළ ධාරාව',district:'දිස්ත්‍රික්කය (උසස් පෙළ ලියූ ස්ථානය)',
zscore:'Z-ලකුණ',cgp:'සාමාන්‍ය දැනුම % (අත්‍යවශ්‍ය නොවේ)',olEng:'සා/පෙළ ඉංග්‍රීසි සාමාර්ථය (අත්‍යවශ්‍ය නොවේ)',olMaths:'සා/පෙළ ගණිත සාමාර්ථය (අත්‍යවශ්‍ය නොවේ)',
select:'— තෝරන්න —',optional:'— අත්‍යවශ්‍ය නොවේ —',subjects:'ඔබේ උසස් පෙළ විෂයන් 3',subject:'විෂය',grade:'සාමාර්ථය',
find:'මගේ පාඨමාලා සොයන්න',example:'උදාහරණය පූරණය කරන්න',clearSaved:'සුරැකි දත්ත මකන්න',cleared:'මෙම උපාංගයේ සුරැකි දත්ත මැකුණි.',
errStream:'කරුණාකර ඔබේ ධාරාව තෝරන්න.',errDistrict:'කරුණාකර ඔබේ දිස්ත්‍රික්කය තෝරන්න.',errZ:'කරුණාකර ඔබේ Z-ලකුණ ඇතුළත් කරන්න.',
errSubjects:'සාමාර්ථ සමඟ වෙනස් විෂයන් 3ක් තෝරන්න.',errCgp:'සාමාන්‍ය දැනුම % 0–100 අතර විය යුතුය.',
streams:{arts:'කලා ධාරාව',commerce:'වාණිජ ධාරාව',biological:'ජීව විද්‍යා ධාරාව',physical:'භෞතික විද්‍යා ධාරාව',engineering_technology:'ඉංජිනේරු තාක්ෂණ ධාරාව',biosystems_technology:'ජෛව පද්ධති තාක්ෂණ ධාරාව'},
coursesTitle:'ඔබට අයදුම් කළ හැකි පාඨමාලා',eligibleCount:'සුදුසු Uni-Code',safe:'ආරක්ෂිතයි',borderline:'ආසන්නයි',dream:'සිහිනයි',nqc:'NQC',
aptitudeCount:'යෝග්‍යතා පරීක්ෂණය අවශ්‍යයි',cutoff:'2025/2026 කඩඉම් ලකුණ',yourZ:'ඔබේ Z-ලකුණ',difference:'වෙනස',intake:'යෝජිත බඳවා ගැනීම',
add:'මගේ ලැයිස්තුවට එක් කරන්න',added:'එක් කළා ✓',details:'විස්තර',hideDetails:'විස්තර සඟවන්න',
eligible:'සුදුසුයි',eligibleApt:'සුදුසුයි — යෝග්‍යතා පරීක්ෂණය අවශ්‍යයි',checkCond:'කොන්දේසිය පරීක්ෂා කරන්න',notEligible:'සුදුසු නැත',
aptBadge:'යෝග්‍යතා / ප්‍රායෝගික පරීක්ෂණය',merit:'සර්ව දිවයින කුසලතාව',pool:'කඩඉම් කාණ්ඩය',
search:'පාඨමාලාව, විශ්වවිද්‍යාලය හෝ Uni-Code සොයන්න',all:'සියල්ල',aptitudeFilter:'යෝග්‍යතා පරීක්ෂණය',checkFilter:'කොන්දේසිය පරීක්ෂා කරන්න',
university:'විශ්වවිද්‍යාලය',allUniversities:'සියලු විශ්වවිද්‍යාල',sort:'පිළිවෙළ',sortBest:'හොඳම අවස්ථාව මුලින්',sortLow:'අඩුම කඩඉම් ලකුණ',sortAZ:'පාඨමාලාව A–Z',sortIntake:'වැඩිම බඳවා ගැනීම',
showMore:'තවත් පෙන්වන්න',showIneligible:'මම සුදුසු නොවන පාඨමාලාද පෙන්වන්න',noResults:'ගැලපෙන පාඨමාලා නැත. පෙරහන් වෙනස් කරන්න, නැතහොත් විෂයන් සහ සාමාර්ථ පරීක්ෂා කරන්න.',
summaryFor:'ප්‍රතිඵල:',reasonStream:'මෙම පාඨමාලාවට ධාරාව නොගැලපේ',reasonSubject:'අවශ්‍ය විෂය නැත හෝ සාමාර්ථය අඩුය',reasonPattern:'සාමාර්ථ රටාව සපුරා නැත',reasonSpecial:'විශේෂ විෂය කොන්දේසිය සපුරා නැත',
minWarn:'විශ්වවිද්‍යාල ප්‍රවේශයට එකම වරකදී අනුමත විෂයන් 3කින් අවම S සාමාර්ථ අවශ්‍යයි. ඔබේ සාමාර්ථ පරීක්ෂා කරන්න — පහත පාඨමාලා බැලිය හැක.',
cgpWarn:'සාමාන්‍ය දැනුම 30%ට අඩුයි: අවම අවශ්‍යතාව 30%යි (අත්පොත බලන්න).',
olCheck:'සා/පෙළ අවශ්‍යතාව පරීක්ෂා කරන්න',olWarn:'ඔබේ සා/පෙළ සාමාර්ථය මෙම පාඨමාලා අවශ්‍යතාවට වඩා අඩු විය හැක. අත්පොත පිටුව පරීක්ෂා කරන්න.',
handbook:'වි.ප්‍ර.කො. අත්පොත 2025/2026',bookEn:'ඉංග්‍රීසි පොත',bookTa:'දෙමළ පොත',bookSi:'සිංහල පොත',
reqPage:'අවශ්‍යතා',unicodePage:'Uni-Code ලැයිස්තුව',cutoffPage:'කඩඉම් වගුව',page:'පිටු',
section:'අත්පොත කොටස',reqSummary:'අත්පොත අවශ්‍යතාව (ඉංග්‍රීසි)',otherCond:'වෙනත් කොන්දේසිය',olReq:'සා/පෙළ අවශ්‍යතාව',
nqcNote:'පසුගිය වසරේ සුදුසුකම් ලැබූවන් නැත — අවස්ථාව නොදනී; සුදුසු නම් අයදුම් කළ හැක.',
aboveCutoff:'කඩඉමට ඉහළින්',belowCutoff:'කඩඉමට පහළින්',
listTitle:'මගේ කැමැත්ත ලැයිස්තුව',listIntro:'වි.ප්‍ර.කො. ඔබේ කැමැත්ත මෙම පිළිවෙළට උත්සාහ කරයි. සැබවින්ම අවශ්‍ය පාඨමාලාව මුලින් තබන්න. උපරිම කැමැත්ත 125කි.',
listCount:'කැමැත්ත',listEmpty:'ඔබේ ලැයිස්තුව හිස්ය. පාඨමාලා පිටුවෙන් එක් කරන්න.',
moveUp:'ඉහළට ගෙන යන්න',moveDown:'පහළට ගෙන යන්න',remove:'ඉවත් කරන්න',clearAll:'සියල්ල මකන්න',confirmClear:'ඔබේ සම්පූර්ණ කැමැත්ත ලැයිස්තුව මකන්නද?',
autoArrange:'ස්වයංක්‍රීයව සකසන්න: සිහිනය → ආසන්න → ආරක්ෂිත',
autoNote:'එක් එක් කාණ්ඩය තුළ ඔබේ පිළිවෙළ එලෙසම පවතී. මතක තබා ගන්න: සැබෑ කැමැත්ත පිළිවෙළයි වැදගත්ම — ඔබ දෙන පිළිවෙළටම තේරීම සිදු වේ.',
warnNoSafe:'අවවාදයයි: ඔබේ ලැයිස්තුවේ ආරක්ෂිත පාඨමාලාවක් නැත. උපස්ථ ලෙස ආරක්ෂිත පාඨමාලා කිහිපයක් එක් කරන්න.',
warnOnlyDream:'අවවාදයයි: ඔබේ ලැයිස්තුවේ ඇත්තේ සිහින පාඨමාලා පමණි. ආසන්න සහ ආරක්ෂිත පාඨමාලාද එක් කරන්න.',
warnAptitude:'ඔබේ ලැයිස්තුවේ සමහර පාඨමාලාවලට යෝග්‍යතා / ප්‍රායෝගික පරීක්ෂණයක් අවශ්‍යයි. එම පරීක්ෂණයට අයදුම් කර සමත් විය යුතුය.',
maxReached:'උපරිම කැමැත්ත 125 සම්පූර්ණයි (වි.ප්‍ර.කො. සීමාව).',
downloadPdf:'කැමැත්ත ලැයිස්තු PDF බාගන්න',printPage:'මුද්‍රණ පිටුව විවෘත කරන්න',copyList:'ලැයිස්තුව පිටපත් කරන්න',whatsappShare:'WhatsApp හරහා බෙදා ගන්න',copied:'පිටපත් කළා ✓',
guideTitle:'විශ්වවිද්‍යාල තේරීම සිදු වන ආකාරය',
g1t:'අවම අවශ්‍යතා',g1:'එකම වරකදී අනුමත විෂයන් 3කින් අවම S සාමාර්ථ (උපරිම උත්සාහ 3ක්) සහ සාමාන්‍ය දැනුමෙන් අවම 30%.',
g2t:'ස්ථාන ලබා දෙන ආකාරය',g2:'ස්ථානවලින් 40%ක් දක්වා සර්ව දිවයින කුසලතාවෙන්, 55%ක් දිස්ත්‍රික් කෝටාවෙන් සහ 5%ක් අධ්‍යාපනික වශයෙන් අවාසිදායක දිස්ත්‍රික්කවලට ලබා දේ. සමහර කලා පාඨමාලා 100% සර්ව දිවයින කුසලතාවෙන් තෝරනු ලැබේ.',
g3t:'කඩඉම් ලකුණ (අවම Z-ලකුණ)',g3:'කඩඉම් ලකුණ යනු පසුගිය වසරේ අවසානයට තේරුණු ශිෂ්‍යයාගේ Z-ලකුණයි. ඉල්ලුම සහ ප්‍රතිඵල අනුව සෑම වසරකම වෙනස් වේ — මාර්ගෝපදේශයක් ලෙස පමණක් භාවිත කරන්න.',
g4t:'උපරිමයට අයදුම් කරන්න',g4:'පසුගිය වසරේ කඩඉම් ලකුණ කුමක් වුවද, සුදුසු උපරිම පාඨමාලා ගණනට (කැමැත්ත 125ක් දක්වා) අයදුම් කරන්න. වැඩි Uni-Code සලකුණු කිරීම ඔබට උපකාරී වේ.',
g5t:'කැමැත්ත පිළිවෙළ',g5:'ඔබ දෙන පිළිවෙළට Uni-Code උත්සාහ කර, ඔබ සුදුසුකම් ලබන පළමු එකට තෝරනු ලැබේ. ඉදිරිපත් කළ පසු පිළිවෙළ වෙනස් කළ නොහැක; සැබෑ පළමු තේරීම මුලින් තබන්න.',
g6t:'යෝග්‍යතා / ප්‍රායෝගික පරීක්ෂණ',g6:'සමහර පාඨමාලා යෝග්‍යතා හෝ ප්‍රායෝගික පරීක්ෂණයට අයදුම් කර සමත් වූවන් පමණක් තෝරයි. අත්පොතේ පරීක්ෂණ පිටුව පරීක්ෂා කර නියමිත වේලාවට අයදුම් කරන්න.',
g7t:'NQC යන්නෙහි තේරුම',g7:'NQC = සුදුසුකම් ලැබූවන් නැත. පසුගිය වසරේ එම දිස්ත්‍රික්කයෙන් කිසිවෙකු සුදුසුකම් ලැබුවේ නැත; එබැවින් කඩඉම් ලකුණක් නැත. සුදුසු නම් අයදුම් කළ හැක.',
g8t:'ඔබේ දිස්ත්‍රික්කය',g8:'ඔබේ දිස්ත්‍රික්කය අත්පොත නීති අනුව ඔබ උසස් පෙළ විභාගය ලියූ ස්ථානයෙන් තීරණය වේ — නිවසේ ලිපිනයෙන් පමණක් නොවේ.',
g9t:'පාඨමාලා අවශ්‍යතා',g9:'සෑම පාඨමාලාවකටම උසස් පෙළ විෂය පූර්ව අවශ්‍යතා ඇත. අයදුම් කිරීමට පෙර සෑම පාඨමාලා කාඩ්පතකම පෙන්වන අවශ්‍යතා පිටුව පරීක්ෂා කරන්න.',
g10t:'කැමැත්ත වෙනස් කිරීම',g10:'ඉදිරිපත් කළ පසු, අත්පොත ක්‍රියාපටිපාටිය සහ කාලසීමා යටතේ පමණක් කැමැත්ත පිළිවෙළ වෙනස් කළ හැක. එම කොටස හොඳින් කියවන්න.',
g11t:'අයදුම් කිරීමේ ක්‍රියාපටිපාටිය',g11:'දී ඇති දින තුළ නිල වි.ප්‍ර.කො. ප්‍රවේශ ද්වාරය හරහා අන්තර්ජාලයෙන් අයදුම් කර, මුද්‍රිත අයදුම්පත ආරක්ෂිතව තබා ගන්න.',
checklist:'අයදුම් කිරීමට පෙර පරීක්ෂා ලැයිස්තුව',
checkItems:['ඔබේ ධාරාව, විෂයන් සහ සාමාර්ථ නිවැරදි දැයි පරීක්ෂා කරන්න','ඔබේ පාඨමාලා සඳහා සා/පෙළ අවශ්‍යතා පරීක්ෂා කරන්න','අවශ්‍ය තැන්වල යෝග්‍යතා පරීක්ෂණවලට අයදුම් කරන්න','සැබෑ පිළිවෙළට කැමැත්ත 125ක් දක්වා සලකුණු කරන්න','සෑම Uni-Code එකක්ම අත්පොත ලැයිස්තුවෙන් තහවුරු කරන්න','අවසන් දිනයට පෙර ඉදිරිපත් කර මුද්‍රණය තබා ගන්න'],
sources:'නිල මූලාශ්‍ර',handbookEn:'වි.ප්‍ර.කො. අත්පොත 2025/2026 — ඉංග්‍රීසි (PDF)',handbookTa:'වි.ප්‍ර.කො. අත්පොත 2025/2026 — දෙමළ (PDF)',handbookSi:'වි.ප්‍ර.කො. අත්පොත 2025/2026 — සිංහල (PDF)',ugcSite:'වි.ප්‍ර.කො. වෙබ් අඩවිය',ugcPortal:'වි.ප්‍ර.කො. ප්‍රවේශ ද්වාරය',
refIndex:'අත්පොත යොමු දර්ශකය (කොටස → පිටුව)',
refNames:{admission_policy:'ප්‍රවේශ ප්‍රතිපත්තිය',minimum_requirements:'අවම අවශ්‍යතා',z_score:'Z-ලකුණ',cutoff_marks:'කඩඉම් ලකුණු',district_determination:'දිස්ත්‍රික්කය තීරණය කිරීම',course_titles:'ධාරාව අනුව පාඨමාලා නම්',prerequisites:'විෂය පූර්ව අවශ්‍යතා',unicode_system:'Uni-Code ක්‍රමය සහ කැමැත්ත',assignment_basis:'අනුයුක්ත කිරීමේ පදනම',change_preference:'කැමැත්ත පිළිවෙළ වෙනස් කිරීම',application_procedure:'අයදුම් කිරීමේ ක්‍රියාපටිපාටිය',online_application:'අන්තර්ජාල අයදුම්පත',unicode_list:'Uni-Code ලැයිස්තුව',ol_requirements:'සා/පෙළ අවශ්‍යතා',aptitude_requirements:'යෝග්‍යතා පරීක්ෂණ අවශ්‍යතා',special_provisions:'විශේෂ විධිවිධාන',previous_year_cutoffs:'පසුගිය වසරේ කඩඉම් ලකුණු'},
disclaimer:'මාර්ගෝපදේශයක් පමණි — වි.ප්‍ර.කො. නොවේ. අයදුම් කිරීමට පෙර සෑම විස්තරයක්ම නිල අත්පොතෙන් සහ ප්‍රවේශ ද්වාරයෙන් තහවුරු කරන්න.',
developedBy:'Developed by Rashidh Hanaan (0722060030)',
pdfTitle:'UGC University Admission — My Preference List',pref:'Preference',course:'Course',chance:'Chance',date:'Date'}
};

Object.assign(I18N.en,{welcomeBack:'Welcome back! Your saved details and preference list were loaded.',
downloadImage:'Download summary image',shareImage:'Share summary image',
summaryTitle:'My UGC course summary',topSafe:'Top Safe courses',
noSafeYet:'No Safe course yet — check Borderline courses and add Safe backups.',
imageShared:'Summary image ready ✓'});
Object.assign(I18N.ta,{welcomeBack:'மீண்டும் வரவேற்கிறோம்! உங்கள் சேமித்த விபரங்களும் விருப்பப் பட்டியலும் ஏற்றப்பட்டன.',
downloadImage:'சுருக்கப் படத்தைப் பதிவிறக்கு',shareImage:'சுருக்கப் படத்தைப் பகிர்',
summaryTitle:'என் ப.மா.ஆ. பாடநெறிச் சுருக்கம்',topSafe:'முன்னணி பாதுகாப்பான பாடநெறிகள்',
noSafeYet:'இன்னும் பாதுகாப்பான பாடநெறி இல்லை — எல்லையில் உள்ள பாடநெறிகளைச் சரிபார்த்து பாதுகாப்பானவற்றைச் சேர்க்கவும்.',
imageShared:'சுருக்கப் படம் தயார் ✓'});
Object.assign(I18N.si,{welcomeBack:'නැවත සාදරයෙන් පිළිගනිමු! ඔබේ සුරැකි විස්තර සහ කැමැත්ත ලැයිස්තුව පූරණය විය.',
downloadImage:'සාරාංශ රූපය බාගන්න',shareImage:'සාරාංශ රූපය බෙදා ගන්න',
summaryTitle:'මගේ වි.ප්‍ර.කො. පාඨමාලා සාරාංශය',topSafe:'ප්‍රධාන ආරක්ෂිත පාඨමාලා',
noSafeYet:'තවම ආරක්ෂිත පාඨමාලාවක් නැත — ආසන්න පාඨමාලා පරීක්ෂා කර ආරක්ෂිත ඒවා එක් කරන්න.',
imageShared:'සාරාංශ රූපය සූදානම් ✓'});

/* ---------- pure helpers (also used by node verification harness) ---------- */
function normaliseWhatsApp(raw){
  let d=String(raw==null?'':raw).replace(/\D/g,'');
  if(d.indexOf('0094')===0)d=d.slice(2);
  if(/^0\d{9}$/.test(d))d='94'+d.slice(1);
  if(!/^\d{9,15}$/.test(d))return null;
  /* Sri Lanka mobile entered without 0: 7xxxxxxxx -> 947xxxxxxxx */
  if(/^7\d{8}$/.test(d))d='94'+d;
  return '+'+d;
}
const GRADE_RANK={A:4,B:3,C:2,S:1,F:0};
function gradeRank(g){return GRADE_RANK[g]==null?-1:GRADE_RANK[g];}
const BASKET01=['Economics','Geography','History','Home Economics','Agricultural Science','Mathematics','Combined Mathematics','Communication & Media Studies','Information & Communication Technology','Accounting','Business Statistics','Political Science','Logic & Scientific Method','Civil Technology','Electrical, Electronic and Information Technology','Agro Technology','Mechanical Technology','Food Technology','Bio-Resource Technology'];
const LANGUAGE_SUBJECTS=['Sinhala','Tamil','English','Arabic','Pali','Sanskrit','Chinese','French','German','Hindi','Japanese','Korean','Russian'];
function patternOk(pattern,subs){
  const ranks=subs.map(s=>gradeRank(s.grade));
  if(ranks.some(r=>r<1))return false;
  if(!pattern||pattern==='3S')return true;
  if(pattern==='1C+2S')return ranks.filter(r=>r>=2).length>=1;
  if(pattern==='2C+1S')return ranks.filter(r=>r>=2).length>=2;
  if(pattern==='1B+2S')return ranks.filter(r=>r>=3).length>=1;
  return true;
}
/* Distinct-subject assignment across required subjects + any-of groups. */
function structuredOk(course,subs){
  const slots=[];
  (course.required_subjects||[]).forEach(r=>slots.push({subjects:[r.subject],min:r.min_grade}));
  (course.any_of_groups||[]).forEach(g=>{for(let i=0;i<(g.count||1);i++)slots.push({subjects:g.subjects,min:g.min_grade});});
  const used=new Array(subs.length).fill(false);
  function bt(i){
    if(i>=slots.length)return true;
    for(let j=0;j<subs.length;j++){
      if(used[j])continue;
      if(slots[i].subjects.indexOf(subs[j].subject)>=0&&gradeRank(subs[j].grade)>=gradeRank(slots[i].min||'S')){
        used[j]=true;if(bt(i+1))return true;used[j]=false;
      }
    }
    return false;
  }
  return bt(0);
}
function specialRule(course,profile){
  const subs=profile.subjects.filter(s=>s.subject&&s.grade);
  const names=subs.map(s=>s.subject);
  const has=n=>names.indexOf(n)>=0;
  const allS=subs.length===3&&subs.every(s=>gradeRank(s.grade)>=1);
  const code=course.code;
  if(code==='019'||code==='112'||code==='128'){
    const basket=names.some(n=>BASKET01.indexOf(n)>=0);
    const langs=names.filter(n=>LANGUAGE_SUBJECTS.indexOf(n)>=0).length;
    return (basket||langs>=2)&&allS;
  }
  if(code==='021')return (profile.stream==='arts'||profile.stream==='commerce')&&allS;
  if(code==='129'||code==='130')return profile.stream==='biological'&&allS;
  if(code==='111'||code==='142')return ['arts','biological','physical'].indexOf(profile.stream)>=0&&allS;
  if(code==='092')return (['commerce','biological','physical'].indexOf(profile.stream)>=0||(profile.stream==='arts'&&(has('Economics')||has('Geography')||has('Business Statistics'))))&&allS;
  if(code==='109')return (profile.stream==='physical'||profile.stream==='commerce')&&allS;
  if(code==='107'){
    const sci=['Chemistry','Biology','Physics','Combined Mathematics','Agricultural Science'];
    const com=['Business Studies','Economics','Accounting'].filter(has).length;
    return allS&&(((profile.stream==='biological'||profile.stream==='physical')&&names.every(n=>sci.indexOf(n)>=0))||(profile.stream==='commerce'&&com>=2));
  }
  if(code==='056'){
    const set=names.slice().sort().join('|');
    return allS&&(set===['Chemistry','Combined Mathematics','Physics'].sort().join('|')||set===['Accounting','Business Studies','Economics'].sort().join('|'));
  }
  if(code==='064'||code==='065'){
    if(!allS)return false;
    const third=code==='064'?['Agricultural Science','Higher Mathematics','Mathematics','Combined Mathematics','Physics']:['Higher Mathematics','Mathematics','Combined Mathematics','Physics'];
    const alt1=has('Biology')&&has('Chemistry')&&names.some(n=>third.indexOf(n)>=0&&n!=='Biology'&&n!=='Chemistry');
    const alt2=(has('Combined Mathematics')||has('Higher Mathematics'))&&(has('Chemistry')||has('Physics'));
    return alt1||alt2;
  }
  if(code==='135'){
    const set=names.slice().sort().join('|');
    const opts=[['Biology','Chemistry','Physics'],['Agricultural Science','Biology','Chemistry'],['Chemistry','Combined Mathematics','Physics']];
    return allS&&opts.some(o=>o.slice().sort().join('|')===set);
  }
  return null; /* not a special-case course */
}
const SPECIAL_CODES=['019','021','056','064','065','092','107','109','111','112','128','129','130','135','142'];
/* Returns {state:'eligible'|'check'|'no', reason:'stream'|'subject'|'pattern'|'special'|null} */
function evaluateCourse(course,profile){
  const subs=profile.subjects.filter(s=>s.subject&&s.grade);
  /* 022 Management Studies (TV): any subject combination (handbook),
     Commerce/Any cutoff pools — not gated to Commerce stream. */
  if(course.code==='022'){
    return subs.length===3&&subs.every(s=>gradeRank(s.grade)>=1)
      ?{state:'eligible',reason:null}:{state:'no',reason:'pattern'};
  }
  if(SPECIAL_CODES.indexOf(course.code)>=0){
    return specialRule(course,profile)?{state:'check',reason:null}:{state:'no',reason:'special'};
  }
  if(course.stream_group&&course.stream_group!=='multi'&&profile.stream!==course.stream_group){
    return {state:'no',reason:'stream'};
  }
  if(!structuredOk(course,subs))return {state:'no',reason:'subject'};
  if(!patternOk(course.grade_pattern,subs))return {state:'no',reason:'pattern'};
  if(course.rule_type==='exact'||course.rule_type==='aptitude')return {state:'eligible',reason:null};
  return {state:'check',reason:null};
}
function poolFor(offering,stream){
  const pools=offering.cutoff_pools||[];
  if(pools.length<=1)return pools[0]||null;
  const code=offering.course_code;
  const byLabel=txt=>pools.find(p=>(p.pool_en||'').toLowerCase().indexOf(txt)>=0);
  if(code==='021')return byLabel(stream==='commerce'?'commerce':'arts')||pools[0];
  if(code==='022')return stream==='commerce'?(byLabel('commerce')||pools[0]):(byLabel('any')||pools[pools.length-1]);
  if(code==='027')return stream==='biological'?(byLabel('biological')||pools[0]):(byLabel('other')||pools[pools.length-1]);
  if(code==='107')return stream==='commerce'?(byLabel('commerce')||pools[pools.length-1]):pools[0];
  return pools[0];
}
function chanceFor(z,cutoff){
  if(cutoff==='NQC'||cutoff==null)return 'nqc';
  if(z>=cutoff+0.05)return 'safe';
  if(z>=cutoff-0.05)return 'borderline';
  return 'dream';
}
/* Eligible summary saved to backend + used for the summary image.
   results: [{offering:{unicode},chance,ev:{state},cutoff}] */
function summarizeResults(results){
  const elig=(results||[]).filter(r=>r.ev&&r.ev.state!=='no');
  const counts={safe:0,borderline:0,dream:0,nqc:0,eligible:elig.length};
  elig.forEach(r=>{if(counts[r.chance]!=null)counts[r.chance]++;});
  const eligibleUniCodes=elig.map(r=>r.offering.unicode);
  const topSafe=elig.filter(r=>r.chance==='safe')
    .slice().sort((a,b)=>(typeof b.cutoff==='number'?b.cutoff:-99)-(typeof a.cutoff==='number'?a.cutoff:-99))
    .slice(0,5).map(r=>r.offering.unicode);
  return {counts:counts,eligibleUniCodes:eligibleUniCodes,topSafe:topSafe};
}
/* Return-and-continue merge: backend saved data fills only fields the
   student has NOT typed/changed in this session (touched = array/Set of
   field names; 'subjects', 'preferences', 'language' are whole units).
   Empty saved values never wipe local values. */
function mergeRestored(currentProfile,currentPrefs,saved,touched){
  const profile=Object.assign({},currentProfile);
  profile.subjects=(currentProfile.subjects||[]).map(x=>Object.assign({},x));
  let prefs=(currentPrefs||[]).slice();
  let changed=false;
  if(!saved)return {profile:profile,prefs:prefs,changed:false,language:null};
  const has=f=>touched&&(typeof touched.has==='function'?touched.has(f):touched.indexOf(f)>=0);
  const scalarMap={name:'name',indexNo:'indexNo',stream:'stream',district:'district',
    z:'zScore',cgp:'cgp',olEnglish:'olEnglish',olMaths:'olMaths'};
  Object.keys(scalarMap).forEach(f=>{
    const v=saved[scalarMap[f]];
    if(!has(f)&&v!=null&&String(v)!==''&&String(profile[f]||'')!==String(v)){
      profile[f]=String(v);changed=true;
    }
  });
  if(!has('subjects')&&Array.isArray(saved.subjects)&&saved.subjects.some(x=>x&&x.subject)){
    const next=[0,1,2].map(i=>({subject:(saved.subjects[i]||{}).subject||'',
      grade:(saved.subjects[i]||{}).grade||''}));
    if(JSON.stringify(next)!==JSON.stringify(profile.subjects)){profile.subjects=next;changed=true;}
  }
  if(!has('preferences')&&Array.isArray(saved.preferences)&&saved.preferences.length){
    const next=saved.preferences.slice(0,125);
    if(JSON.stringify(next)!==JSON.stringify(prefs)){prefs=next;changed=true;}
  }
  const language=(!has('language')&&saved.language&&I18N[saved.language])?saved.language:null;
  return {profile:profile,prefs:prefs,changed:changed,language:language};
}
if(typeof module!=='undefined'&&module.exports){
  module.exports={normaliseWhatsApp,evaluateCourse,poolFor,chanceFor,structuredOk,patternOk,specialRule,I18N,summarizeResults,mergeRestored};
}

/* ---------- browser app ---------- */
if(typeof document!=='undefined'){
let DATA=null,TRANS=null,CONFIG={googleSheetsWebAppUrl:'',announcement:''};
let lang='en',screen='check',entered=false,whatsapp=null,announcement='';
let profile={name:'',indexNo:'',stream:'',district:'',z:'',cgp:'',olEnglish:'',olMaths:'',
  subjects:[{subject:'',grade:''},{subject:'',grade:''},{subject:'',grade:''}]};
let prefs=[],results=[],formError='',notice='';
let filter={q:'',chance:'all',uni:'',sort:'best',showIneligible:false,shown:30};
let expanded=new Set();
let touchedFields=new Set(); /* fields typed this session: restore must not overwrite */
let restoring=false; /* fetching saved student: hold backend saves until merge done */
const STREAMS=['arts','commerce','biological','physical','engineering_technology','biosystems_technology'];
const STREAM_SUBJECTS={
 biological:['Biology','Chemistry','Physics','Agricultural Science','Combined Mathematics','Mathematics','Higher Mathematics'],
 physical:['Combined Mathematics','Physics','Chemistry','Higher Mathematics','Mathematics','Information & Communication Technology'],
 commerce:['Accounting','Business Studies','Economics','Business Statistics','Mathematics','Information & Communication Technology'],
 arts:['History','Geography','Political Science','Economics','Logic & Scientific Method','Communication & Media Studies','Sinhala','Tamil','English','Accounting','Business Statistics','Mathematics','Home Economics','Agricultural Science','Information & Communication Technology','Art','Music','Dancing','Drama & Theatre'],
 engineering_technology:['Engineering Technology','Science for Technology','Information & Communication Technology','Civil Technology','Electrical, Electronic and Information Technology','Mechanical Technology','Food Technology','Agro Technology','Bio-Resource Technology','Mathematics'],
 biosystems_technology:['Biosystems Technology','Science for Technology','Agricultural Science','Biology','Chemistry','Agro Technology','Food Technology','Bio-Resource Technology','Mathematics']};
function t(){return I18N[lang]||I18N.en;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function courseByCode(code){return DATA.courses.find(c=>c.code===code);}
function courseName(code){const c=courseByCode(code);if(!c)return code;if(lang==='en')return c.course_en;const tr=TRANS.courses[code];return (tr&&tr[lang])||c.course_en;}
function uniName(en){if(lang==='en')return en;const tr=TRANS.universities[en];return (tr&&tr[lang])||en;}
function districtName(en){if(lang==='en')return en;const tr=TRANS.districts[en];return (tr&&tr[lang])||en;}
function subjectName(en){if(lang==='en')return en;const tr=TRANS.subjects[en];return (tr&&tr[lang])||en;}
function bookName(){return lang==='ta'?t().bookTa:lang==='si'?t().bookSi:t().bookEn;}
function refLine(offering,pool){
  const req=offering.handbook_req_page&&offering.handbook_req_page[lang];
  const uni=offering.unicode_list_page&&offering.unicode_list_page[lang];
  const cut=pool&&pool.cutoff_source_page;
  return t().handbook+' ('+bookName()+'): '+t().reqPage+' '+t().page+req+' · '+t().unicodePage+' '+t().page+uni+' · '+t().cutoffPage+' '+t().page+cut;
}
function sectionRef(key,sectionLabel){
  const pages=DATA.meta&&DATA.meta.section_pages&&DATA.meta.section_pages[lang];
  const p=pages&&pages[key];
  return '<div class="refline">'+esc(t().handbook)+' ('+esc(bookName())+')'+(sectionLabel?' · '+esc(sectionLabel):'')+' · '+esc(t().page)+esc(p)+'</div>';
}
function persistLocal(){
  store('ugc-guide-lang',lang);
  store('ugc-guide-profile',JSON.stringify(profile));
  store('ugc-guide-prefs',JSON.stringify(prefs));
  if(whatsapp)store('ugc-guide-whatsapp',whatsapp);
}
function restoreLocal(){
  lang=store('ugc-guide-lang')||'en';if(!I18N[lang])lang='en';
  try{const p=JSON.parse(store('ugc-guide-profile')||'null');if(p&&p.subjects)profile=Object.assign(profile,p);}catch(e){}
  try{prefs=JSON.parse(store('ugc-guide-prefs')||'[]');if(!Array.isArray(prefs))prefs=[];}catch(e){prefs=[];}
  whatsapp=normaliseWhatsApp(store('ugc-guide-whatsapp')||'');
}
/* ----- backend sync: never blocks the student ----- */
let syncTimer=null,syncInFlight=false,syncPending=false,retryDelay=4000,chipTimer=null;
function backendUrl(){return (CONFIG.googleSheetsWebAppUrl||'').trim();}
function backendPost(payload){
  return fetch(backendUrl(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(payload)}).then(r=>r.json());
}
function showChip(html,sticky){
  const chip=document.getElementById('sync-chip');if(!chip)return;
  chip.innerHTML=html;chip.classList.add('on');
  if(chipTimer)clearTimeout(chipTimer);
  if(!sticky)chipTimer=setTimeout(()=>chip.classList.remove('on'),2600);
}
function eligibleSummary(){
  if(!DATA||validateProfile())return null; /* partial typing: backend keeps earlier counts */
  computeResults();
  return summarizeResults(results);
}
function savePayload(){
  const sum=eligibleSummary();
  return {action:'saveStudent',whatsapp:whatsapp,language:lang,
    name:profile.name,indexNo:profile.indexNo,stream:profile.stream,district:profile.district,
    zScore:profile.z,cgp:profile.cgp,olEnglish:profile.olEnglish,olMaths:profile.olMaths,
    subjects:profile.subjects,preferences:prefs.slice(),
    summary:sum?sum.counts:null,
    eligibleUniCodes:sum?sum.eligibleUniCodes:null,
    clientTime:new Date().toISOString()};
}
function queueSave(immediate){
  persistLocal();
  if(!entered||!whatsapp)return;
  if(!backendUrl()){showChip('✓ '+esc(t().savedDevice));return;}
  syncPending=true;
  showChip('<span class="spinner"></span>'+esc(t().saving),true);
  if(syncTimer)clearTimeout(syncTimer);
  syncTimer=setTimeout(flushSave,immediate?0:1200);
}
function flushSave(){
  if(restoring)return; /* merge saved data first, then save once */
  if(syncInFlight||!syncPending)return;
  if(!backendUrl())return;
  syncInFlight=true;syncPending=false;
  const payload=savePayload();
  store('ugc-guide-pending-save',JSON.stringify(payload));
  backendPost(payload).then(r=>{
    syncInFlight=false;
    if(r&&r.ok){retryDelay=4000;store('ugc-guide-pending-save','');showChip('✓ '+esc(t().saved));}
    else throw new Error((r&&r.error)||'save failed');
    if(syncPending)flushSave();
  }).catch(()=>{
    syncInFlight=false;syncPending=true;
    showChip('<span class="spinner"></span>'+esc(t().saving),true);
    if(syncTimer)clearTimeout(syncTimer);
    syncTimer=setTimeout(flushSave,retryDelay);
    retryDelay=Math.min(retryDelay*2,60000);
  });
}
function recordVisit(){
  if(!whatsapp)return;
  try{
    const k='ugc-guide-visitors';const m=JSON.parse(store(k)||'{}');
    const now=new Date().toISOString();
    if(m[whatsapp]){m[whatsapp].count++;m[whatsapp].last=now;}
    else m[whatsapp]={count:1,first:now,last:now};
    store(k,JSON.stringify(m));
  }catch(e){}
  if(backendUrl())backendPost({action:'recordVisit',whatsapp:whatsapp}).catch(()=>{});
}
function setAnnouncement(text,expiry){
  if(expiry&&Date.now()>Date.parse(expiry))text='';
  announcement=text||'';
  store('ugc-guide-announcement',JSON.stringify({text:announcement,expiry:expiry||''}));
  if(entered)render();else renderGate();
}
function loadAnnouncement(){
  try{const c=JSON.parse(store('ugc-guide-announcement')||'null');
    if(c&&c.text&&!(c.expiry&&Date.now()>Date.parse(c.expiry)))announcement=c.text;}catch(e){}
  if(!announcement&&CONFIG.announcement)announcement=CONFIG.announcement;
  if(backendUrl()){
    fetch(backendUrl()+'?action=ping').catch(()=>{});
    fetch(backendUrl()+'?action=announcement').then(r=>r.json())
      .then(r=>{if(r&&r.ok&&typeof r.announcement==='string')setAnnouncement(r.announcement,r.announcementExpiry||'');})
      .catch(()=>{});
  }
}
/* ----- rendering ----- */
function langBar(){
  return '<div class="langbar">'+[['en','English'],['ta','தமிழ்'],['si','සිංහල']]
    .map(x=>'<button type="button" data-action="lang" data-lang="'+x[0]+'" class="'+(lang===x[0]?'on':'')+'">'+x[1]+'</button>').join('')+'</div>';
}
function renderGate(manual){
  const saved=whatsapp;
  document.getElementById('app').innerHTML=
  '<div class="gate"><div class="gate-card">'+langBar()+
  '<h1>'+esc(t().title)+'</h1><p>'+esc(t().gateSub)+'</p>'+
  (announcement?'<div class="announce">'+esc(announcement)+'</div>':'')+
  (saved&&!manual?
    '<button type="button" class="btn wide" data-action="continue">'+esc(t().continueAs)+' '+esc(saved)+'</button>'+
    '<button type="button" class="btn ghost wide" data-action="another">'+esc(t().another)+'</button>'
  :
    '<label for="gate-wa">'+esc(t().waLabel)+'</label>'+
    '<input id="gate-wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="07X XXX XXXX" value="">'+
    '<div class="err" id="gate-err"></div>'+
    '<button type="button" class="btn wide" data-action="enter">'+esc(t().enter)+'</button>')+
  '<p class="small">'+esc(t().gateNote)+'</p>'+
  '<p class="small">'+esc(t().source)+'</p>'+
  '</div></div>';
  const inp=document.getElementById('gate-wa');
  if(inp)inp.addEventListener('keydown',e=>{if(e.key==='Enter')enterWith(inp.value);});
}
function enterWith(raw){
  const num=normaliseWhatsApp(raw);
  if(!num){const e=document.getElementById('gate-err');if(e)e.textContent=t().waErr;return;}
  whatsapp=num;entered=true;persistLocal();
  render();            /* enter immediately — sync runs in background */
  recordVisit();
  restoreFromBackend(); /* return-and-continue, then save merged data */
}
function restoreFromBackend(){
  if(!backendUrl()||!whatsapp){queueSave(true);return;}
  restoring=true;
  const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),9000));
  Promise.race([backendPost({action:'getStudent',whatsapp:whatsapp}),timeout])
  .then(r=>{
    restoring=false;
    if(r&&r.ok&&r.student){
      const merged=mergeRestored(profile,prefs,r.student,touchedFields);
      profile=merged.profile;
      prefs=merged.prefs.filter(u=>DATA.offerings.some(o=>o.unicode===u)).slice(0,125);
      if(merged.language&&merged.language!==lang)lang=merged.language;
      results=[];
      if(merged.changed||merged.language)notice=t().welcomeBack;
      persistLocal();render();
    }
    queueSave(true);
  }).catch(()=>{restoring=false;queueSave(true);});
}
function headerHtml(){
  return '<header class="top"><div class="wrap"><h1>'+esc(t().title)+'</h1>'+
  '<p class="sub">'+esc(t().source)+'</p>'+langBar()+'</div></header>';
}
function navHtml(){
  const items=[['check',t().navCheck],['courses',t().navCourses],['list',t().navList+' ('+prefs.length+')'],['guide',t().navGuide]];
  return '<nav class="bottom">'+items.map(x=>'<button type="button" data-action="nav" data-screen="'+x[0]+'" class="'+(screen===x[0]?'on':'')+'">'+esc(x[1])+'</button>').join('')+'</nav>';
}
function options(list,current,placeholder,labelFn){
  return '<option value="">'+esc(placeholder)+'</option>'+list.map(v=>
    '<option value="'+esc(v)+'"'+(v===current?' selected':'')+'>'+esc(labelFn?labelFn(v):v)+'</option>').join('');
}
function subjectOptions(current){
  const all=Object.keys(TRANS.subjects);
  const first=(STREAM_SUBJECTS[profile.stream]||[]).filter(s=>all.indexOf(s)>=0);
  const rest=all.filter(s=>first.indexOf(s)<0).sort();
  const ordered=first.concat(rest);
  return '<option value="">'+esc(t().select)+'</option>'+ordered.map(s=>
    '<option value="'+esc(s)+'"'+(s===current?' selected':'')+'>'+esc(subjectName(s))+'</option>').join('');
}
function checkHtml(){
  const grades=['A','B','C','S','F'];
  let h='<section class="card"><h2>'+esc(t().checkTitle)+'</h2><p>'+esc(t().checkIntro)+'</p>';
  if(notice)h+='<div class="okbox">'+esc(notice)+'</div>';
  h+='<div class="grid">'+
  '<div><label for="f-name">'+esc(t().name)+'</label><input id="f-name" data-field="name" value="'+esc(profile.name)+'" autocomplete="name"></div>'+
  '<div><label for="f-index">'+esc(t().indexNo)+'</label><input id="f-index" data-field="indexNo" value="'+esc(profile.indexNo)+'" inputmode="numeric"></div>'+
  '<div><label for="f-stream">'+esc(t().stream)+'</label><select id="f-stream" data-field="stream">'+options(STREAMS,profile.stream,t().select,s=>t().streams[s])+'</select></div>'+
  '<div><label for="f-district">'+esc(t().district)+'</label><select id="f-district" data-field="district">'+options(DATA.districts,profile.district,t().select,districtName)+'</select></div>'+
  '<div><label for="f-z">'+esc(t().zscore)+'</label><input id="f-z" data-field="z" type="number" step="0.0001" inputmode="decimal" placeholder="1.9000" value="'+esc(profile.z)+'"></div>'+
  '<div><label for="f-cgp">'+esc(t().cgp)+'</label><input id="f-cgp" data-field="cgp" type="number" min="0" max="100" step="1" inputmode="numeric" value="'+esc(profile.cgp)+'"></div>'+
  '<div><label for="f-ole">'+esc(t().olEng)+'</label><select id="f-ole" data-field="olEnglish">'+options(grades,profile.olEnglish,t().optional)+'</select></div>'+
  '<div><label for="f-olm">'+esc(t().olMaths)+'</label><select id="f-olm" data-field="olMaths">'+options(grades,profile.olMaths,t().optional)+'</select></div>'+
  '</div><h3>'+esc(t().subjects)+'</h3>';
  profile.subjects.forEach((s,i)=>{
    h+='<div class="grid3"><div><label for="f-sub'+i+'">'+esc(t().subject)+' '+(i+1)+'</label>'+
    '<select id="f-sub'+i+'" data-subject="'+i+'">'+subjectOptions(s.subject)+'</select></div>'+
    '<div><label for="f-gr'+i+'">'+esc(t().grade)+'</label>'+
    '<select id="f-gr'+i+'" data-grade="'+i+'">'+options(grades,s.grade,t().select)+'</select></div></div>';
  });
  if(formError)h+='<div class="err">'+esc(formError)+'</div>';
  h+='<button type="button" class="btn wide" data-action="find">'+esc(t().find)+'</button>'+
  '<div class="btnrow"><button type="button" class="btn ghost" data-action="example">'+esc(t().example)+'</button>'+
  '<button type="button" class="btn danger" data-action="clear-saved">'+esc(t().clearSaved)+'</button></div>'+
  sectionRef('prerequisites','§2.2')+'</section>';
  return h;
}
function validateProfile(){
  if(!profile.stream)return t().errStream;
  if(!profile.district)return t().errDistrict;
  if(profile.z===''||isNaN(parseFloat(profile.z)))return t().errZ;
  if(profile.cgp!==''&&(isNaN(parseFloat(profile.cgp))||parseFloat(profile.cgp)<0||parseFloat(profile.cgp)>100))return t().errCgp;
  const subs=profile.subjects;
  if(subs.some(s=>!s.subject||!s.grade))return t().errSubjects;
  if(new Set(subs.map(s=>s.subject)).size!==3)return t().errSubjects;
  return '';
}
function computeResults(){
  const di=DATA.districts.indexOf(profile.district);
  const z=parseFloat(profile.z);
  results=DATA.offerings.map(o=>{
    const course=courseByCode(o.course_code);
    const pool=poolFor(o,profile.stream);
    const cutoff=pool?pool.cutoffs[di]:null;
    const ev=evaluateCourse(course,profile);
    return {offering:o,course:course,pool:pool,cutoff:cutoff,chance:chanceFor(z,cutoff),ev:ev,z:z};
  });
  return results;
}
function chanceBadge(r){
  if(r.chance==='nqc')return '<span class="badge nqc">NQC</span>';
  return '<span class="badge '+r.chance+'">'+esc(t()[r.chance])+'</span>';
}
function stateBadge(r){
  if(r.ev.state==='no')return '<span class="badge dream">'+esc(t().notEligible)+'</span>';
  if(r.ev.state==='check')return '<span class="badge check">'+esc(t().checkCond)+'</span>';
  if(r.course.aptitude_test||(r.pool&&r.pool.aptitude))return '<span class="badge elig">'+esc(t().eligibleApt)+'</span>';
  return '<span class="badge elig">'+esc(t().eligible)+'</span>';
}
function olWarning(r){
  if(!r.course.ol_requirements)return '';
  const req=r.course.ol_requirements;
  let warn=false;
  if(/English/i.test(req)&&/C/.test(req)&&profile.olEnglish&&gradeRank(profile.olEnglish)<2)warn=true;
  if(/Mathematics/i.test(req)&&/C/.test(req)&&profile.olMaths&&gradeRank(profile.olMaths)<2)warn=true;
  const pages=DATA.meta.section_pages[lang];
  return '<div class="'+(warn?'warnbox':'refline')+'">'+esc(warn?t().olWarn:t().olCheck)+
    ' · '+esc(t().handbook)+' ('+esc(bookName())+') · '+esc(t().page)+esc(pages.ol_requirements)+'</div>';
}
function courseCard(r){
  const o=r.offering,c=r.course;
  const inList=prefs.indexOf(o.unicode)>=0;
  const apt=c.aptitude_test||(r.pool&&r.pool.aptitude);
  let h='<article class="course'+(r.ev.state==='no'?' ineligible':'')+'"><div class="course-head">'+
  '<span class="unicode">'+esc(o.unicode)+'</span><div class="course-title">'+esc(courseName(c.code))+
  '<div class="uni">'+esc(uniName(o.university_en))+'</div></div>'+chanceBadge(r)+'</div>'+
  '<div>'+stateBadge(r)+(apt?'<span class="badge apt">'+esc(t().aptBadge)+'</span>':'')+
  (r.pool&&r.pool.all_island_merit?'<span class="badge merit">'+esc(t().merit)+'</span>':'')+'</div>'+
  '<div class="meta"><span>'+esc(t().cutoff)+': <b>'+(r.cutoff==='NQC'?'NQC':Number(r.cutoff).toFixed(4))+'</b></span>';
  if(typeof r.cutoff==='number'){
    const diff=r.z-r.cutoff;
    h+='<span>'+esc(t().difference)+': <b>'+(diff>=0?'+':'')+diff.toFixed(4)+'</b> ('+esc(diff>=0?t().aboveCutoff:t().belowCutoff)+')</span>';
  }
  if(c.intake!=null)h+='<span>'+esc(t().intake)+': <b>'+esc(c.intake)+'</b></span>';
  if(r.pool&&r.pool.pool_en)h+='<span>'+esc(t().pool)+': <b>'+esc(r.pool.pool_en)+'</b></span>';
  h+='</div>';
  if(r.chance==='nqc'&&r.ev.state!=='no')h+='<p class="small">'+esc(t().nqcNote)+'</p>';
  if(r.ev.state==='no'){
    const reason={stream:t().reasonStream,subject:t().reasonSubject,pattern:t().reasonPattern,special:t().reasonSpecial}[r.ev.reason]||'';
    h+='<p class="small">'+esc(reason)+'</p>';
  }
  h+='<div class="refline">'+esc(refLine(o,r.pool))+'</div>'+olWarning(r);
  if(apt){
    const pages=DATA.meta.section_pages[lang];
    h+='<div class="refline">'+esc(t().aptBadge)+' · '+esc(t().handbook)+' ('+esc(bookName())+') · '+esc(t().page)+esc(pages.aptitude_requirements)+'</div>';
  }
  h+='<div class="btnrow">';
  if(r.ev.state!=='no')h+='<button type="button" class="btn'+(inList?' ghost':'')+'" data-action="toggle-pref" data-unicode="'+esc(o.unicode)+'">'+esc(inList?t().added:t().add)+'</button>';
  h+='<button type="button" class="btn ghost" data-action="details" data-unicode="'+esc(o.unicode)+'">'+esc(expanded.has(o.unicode)?t().hideDetails:t().details)+'</button></div>';
  if(expanded.has(o.unicode)){
    h+='<div class="detail"><p><b>'+esc(t().section)+':</b> '+esc(c.section||'')+'</p>';
    if(c.requirement_summary_en)h+='<p><b>'+esc(t().reqSummary)+':</b> '+esc(c.requirement_summary_en)+'</p>';
    if(c.ol_requirements)h+='<p><b>'+esc(t().olReq)+':</b> '+esc(c.ol_requirements)+'</p>';
    if(c.other)h+='<p><b>'+esc(t().otherCond)+':</b> '+esc(c.other)+'</p>';
    h+='<div class="refline">'+esc(refLine(o,r.pool))+'</div></div>';
  }
  return h+'</article>';
}
function coursesHtml(){
  if(!results.length)computeResults();
  const elig=results.filter(r=>r.ev.state!=='no');
  const counts={safe:0,borderline:0,dream:0,nqc:0,apt:0};
  elig.forEach(r=>{counts[r.chance]++;if(r.course.aptitude_test||(r.pool&&r.pool.aptitude))counts.apt++;});
  const subs=profile.subjects.map(s=>subjectName(s.subject)+' '+s.grade).join(', ');
  let h='<section class="card"><h2>'+esc(t().coursesTitle)+'</h2>'+
  '<p>'+esc(t().summaryFor)+' <b>'+esc(t().streams[profile.stream]||'')+'</b> · '+esc(districtName(profile.district))+
  ' · '+esc(t().yourZ)+': <b>'+esc(profile.z)+'</b><br>'+esc(subs)+'</p>';
  const allS=profile.subjects.every(s=>gradeRank(s.grade)>=1);
  if(!allS)h+='<div class="warnbox">'+esc(t().minWarn)+sectionRef('minimum_requirements','§1.2')+'</div>';
  if(profile.cgp!==''&&parseFloat(profile.cgp)<30)h+='<div class="warnbox">'+esc(t().cgpWarn)+sectionRef('minimum_requirements','§1.2')+'</div>';
  h+='<div class="stats">'+
  '<div class="stat"><b>'+elig.length+'</b>'+esc(t().eligibleCount)+'</div>'+
  '<div class="stat"><b>'+counts.safe+'</b>'+esc(t().safe)+'</div>'+
  '<div class="stat"><b>'+counts.borderline+'</b>'+esc(t().borderline)+'</div>'+
  '<div class="stat"><b>'+counts.dream+'</b>'+esc(t().dream)+'</div>'+
  '<div class="stat"><b>'+counts.apt+'</b>'+esc(t().aptitudeCount)+'</div></div>'+
  '<div class="btnrow"><button type="button" class="btn" data-action="download-image">'+esc(t().downloadImage)+'</button>'+
  '<button type="button" class="btn ghost" data-action="share-image">'+esc(t().shareImage)+'</button></div>';
  const unis=[...new Set(DATA.offerings.map(o=>o.university_en))].sort();
  h+='<label for="f-q">'+esc(t().search)+'</label><input id="f-q" data-filter="q" value="'+esc(filter.q)+'">'+
  '<div class="chips">'+[['all',t().all],['safe',t().safe],['borderline',t().borderline],['dream',t().dream],['aptitude',t().aptitudeFilter],['check',t().checkFilter]]
    .map(x=>'<button type="button" class="chip'+(filter.chance===x[0]?' on':'')+'" data-action="chance" data-chance="'+x[0]+'">'+esc(x[1])+'</button>').join('')+'</div>'+
  '<div class="grid"><div><label for="f-uni">'+esc(t().university)+'</label><select id="f-uni" data-filter="uni">'+options(unis,filter.uni,t().allUniversities,uniName)+'</select></div>'+
  '<div><label for="f-sort">'+esc(t().sort)+'</label><select id="f-sort" data-filter="sort">'+
  [['best',t().sortBest],['low',t().sortLow],['az',t().sortAZ],['intake',t().sortIntake]]
    .map(x=>'<option value="'+x[0]+'"'+(filter.sort===x[0]?' selected':'')+'>'+esc(x[1])+'</option>').join('')+'</select></div></div>'+
  '<label class="toggle"><input type="checkbox" data-filter="showIneligible"'+(filter.showIneligible?' checked':'')+'> '+esc(t().showIneligible)+'</label>';
  let list=results.filter(r=>filter.showIneligible||r.ev.state!=='no');
  if(filter.chance==='aptitude')list=list.filter(r=>r.course.aptitude_test||(r.pool&&r.pool.aptitude));
  else if(filter.chance==='check')list=list.filter(r=>r.ev.state==='check');
  else if(filter.chance!=='all')list=list.filter(r=>r.chance===filter.chance);
  if(filter.uni)list=list.filter(r=>r.offering.university_en===filter.uni);
  if(filter.q){
    const q=filter.q.toLowerCase();
    list=list.filter(r=>(r.offering.unicode+' '+r.course.course_en+' '+courseName(r.course.code)+' '+r.offering.university_en+' '+uniName(r.offering.university_en)).toLowerCase().indexOf(q)>=0);
  }
  const gap=r=>typeof r.cutoff==='number'?Math.abs(r.cutoff-r.z):999;
  if(filter.sort==='best')list.sort((a,b)=>gap(a)-gap(b));
  else if(filter.sort==='low')list.sort((a,b)=>(typeof a.cutoff==='number'?a.cutoff:999)-(typeof b.cutoff==='number'?b.cutoff:999));
  else if(filter.sort==='az')list.sort((a,b)=>courseName(a.course.code).localeCompare(courseName(b.course.code)));
  else if(filter.sort==='intake')list.sort((a,b)=>(b.course.intake||0)-(a.course.intake||0));
  h+='<p class="small">'+list.length+' / '+results.length+'</p>';
  if(!list.length)h+='<p>'+esc(t().noResults)+'</p>';
  h+=list.slice(0,filter.shown).map(courseCard).join('');
  if(list.length>filter.shown)h+='<button type="button" class="btn ghost wide" data-action="show-more">'+esc(t().showMore)+' ('+(list.length-filter.shown)+')</button>';
  return h+'</section>';
}
function resultFor(unicode){
  if(!results.length)computeResults();
  return results.find(r=>r.offering.unicode===unicode);
}
function listHtml(){
  let h='<section class="card"><h2>'+esc(t().listTitle)+' ('+prefs.length+'/125)</h2><p>'+esc(t().listIntro)+'</p>';
  const subs=profile.subjects.filter(s=>s.subject).map(s=>subjectName(s.subject)+' '+s.grade).join(', ');
  h+='<p class="small">'+esc(profile.name||'')+(profile.indexNo?' · '+esc(profile.indexNo):'')+
     (profile.stream?' · '+esc(t().streams[profile.stream]):'')+(profile.district?' · '+esc(districtName(profile.district)):'')+
     (profile.z?' · Z '+esc(profile.z):'')+(subs?'<br>'+esc(subs):'')+'</p>';
  if(notice)h+='<div class="okbox">'+esc(notice)+'</div>';
  if(!prefs.length)return h+'<p>'+esc(t().listEmpty)+'</p></section>';
  const rs=prefs.map(resultFor).filter(Boolean);
  if(!rs.some(r=>r.chance==='safe'))h+='<div class="warnbox">'+esc(t().warnNoSafe)+'</div>';
  if(rs.every(r=>r.chance==='dream'))h+='<div class="warnbox">'+esc(t().warnOnlyDream)+'</div>';
  if(rs.some(r=>r.course.aptitude_test||(r.pool&&r.pool.aptitude)))h+='<div class="warnbox">'+esc(t().warnAptitude)+sectionRef('aptitude_requirements','')+'</div>';
  h+=prefs.map((u,i)=>{
    const r=resultFor(u);if(!r)return '';
    return '<div class="prefitem"><span class="prefnum">'+(i+1)+'</span><div class="prefmain">'+
    '<b>'+esc(u)+' — '+esc(courseName(r.course.code))+'</b><div class="uni">'+esc(uniName(r.offering.university_en))+'</div>'+
    chanceBadge(r)+' <span class="small">'+esc(t().cutoff)+': '+(r.cutoff==='NQC'?'NQC':Number(r.cutoff).toFixed(4))+'</span>'+
    '<div class="refline">'+esc(refLine(r.offering,r.pool))+'</div></div>'+
    '<button type="button" class="iconbtn" data-action="pref-up" data-i="'+i+'" aria-label="'+esc(t().moveUp)+'"'+(i===0?' disabled':'')+'>↑</button>'+
    '<button type="button" class="iconbtn" data-action="pref-down" data-i="'+i+'" aria-label="'+esc(t().moveDown)+'"'+(i===prefs.length-1?' disabled':'')+'>↓</button>'+
    '<button type="button" class="iconbtn" data-action="pref-remove" data-i="'+i+'" aria-label="'+esc(t().remove)+'">✕</button></div>';
  }).join('');
  h+='<p class="small">'+esc(t().autoNote)+'</p><div class="btnrow">'+
  '<button type="button" class="btn ghost" data-action="auto-arrange">'+esc(t().autoArrange)+'</button>'+
  '<button type="button" class="btn" data-action="download-pdf">'+esc(t().downloadPdf)+'</button>'+
  '<button type="button" class="btn ghost" data-action="print-page">'+esc(t().printPage)+'</button>'+
  '<button type="button" class="btn ghost" data-action="copy-list">'+esc(t().copyList)+'</button>'+
  '<button type="button" class="btn ghost" data-action="whatsapp-share">'+esc(t().whatsappShare)+'</button>'+
  '<button type="button" class="btn ghost" data-action="download-image">'+esc(t().downloadImage)+'</button>'+
  '<button type="button" class="btn ghost" data-action="share-image">'+esc(t().shareImage)+'</button>'+
  '<button type="button" class="btn danger" data-action="clear-prefs">'+esc(t().clearAll)+'</button></div>'+
  sectionRef('unicode_system','§3.1')+'</section>';
  return h;
}
function guideHtml(){
  const cards=[
    ['g1','minimum_requirements','§1.2'],['g2','admission_policy','§1.1'],['g3','cutoff_marks','§1.4'],
    ['g4','unicode_system','§3.1'],['g5','assignment_basis','§3.2'],['g6','aptitude_requirements',''],
    ['g7','previous_year_cutoffs','§9'],['g8','district_determination','§1.5'],['g9','prerequisites','§2.2'],
    ['g10','change_preference','§3.3'],['g11','application_procedure','§4.1']];
  let h='<section class="card"><h2>'+esc(t().guideTitle)+'</h2>';
  cards.forEach(c=>{
    h+='<h3>'+esc(t()[c[0]+'t'])+'</h3><p>'+esc(t()[c[0]])+'</p>'+sectionRef(c[1],c[2]);
  });
  h+='<h3>'+esc(t().checklist)+'</h3><ul>'+t().checkItems.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
  sectionRef('online_application','§5')+
  '<h3>'+esc(t().sources)+'</h3><ul>'+
  '<li><a href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf" target="_blank" rel="noopener">'+esc(t().handbookEn)+'</a></li>'+
  '<li><a href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_tamil.pdf" target="_blank" rel="noopener">'+esc(t().handbookTa)+'</a></li>'+
  '<li><a href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_sinhala.pdf" target="_blank" rel="noopener">'+esc(t().handbookSi)+'</a></li>'+
  '<li><a href="https://www.ugc.ac.lk/" target="_blank" rel="noopener">'+esc(t().ugcSite)+'</a></li>'+
  '<li><a href="https://admission.ugc.ac.lk/" target="_blank" rel="noopener">'+esc(t().ugcPortal)+'</a></li></ul>';
  const pages=DATA.meta.section_pages[lang];
  h+='<h3>'+esc(t().refIndex)+'</h3><p class="small">'+esc(t().handbook)+' ('+esc(bookName())+')</p><div class="tablewrap"><table><tbody>'+
  Object.keys(t().refNames).map(k=>'<tr><td>'+esc(t().refNames[k])+'</td><td>'+esc(t().page)+esc(pages[k])+'</td></tr>').join('')+
  '</tbody></table></div></section>';
  return h;
}
function render(){
  if(!entered){renderGate(false);return;}
  let body='';
  if(screen==='check')body=checkHtml();
  else if(screen==='courses')body=coursesHtml();
  else if(screen==='list')body=listHtml();
  else body=guideHtml();
  document.getElementById('app').innerHTML=headerHtml()+'<main class="wrap">'+
    (announcement?'<div class="announce">'+esc(announcement)+'</div>':'')+body+
    '<footer>'+esc(t().disclaimer)+'<br>'+esc(t().developedBy)+'</footer></main>'+navHtml();
  document.documentElement.lang=lang;
}
/* ----- preference list text / PDF / print ----- */
function prefRows(){
  return prefs.map((u,i)=>{
    const r=resultFor(u);
    return {n:i+1,unicode:u,course:r?r.course.course_en:'',courseLocal:r?courseName(r.course.code):'',
      university:r?r.offering.university_en:'',universityLocal:r?uniName(r.offering.university_en):'',
      cutoff:r?(r.cutoff==='NQC'?'NQC':Number(r.cutoff).toFixed(4)):'',
      chance:r?t()[r.chance]:'',ref:r?refLine(r.offering,r.pool):'',
      reqPage:r&&r.offering.handbook_req_page?r.offering.handbook_req_page[lang]:'',
      uniPage:r&&r.offering.unicode_list_page?r.offering.unicode_list_page[lang]:'',
      cutPage:r&&r.pool?r.pool.cutoff_source_page:''};
  });
}
function listText(){
  const subs=profile.subjects.filter(s=>s.subject).map(s=>subjectName(s.subject)+' '+s.grade).join(', ');
  const lines=[t().pdfTitle,
    (profile.name||'')+(profile.indexNo?' · '+profile.indexNo:''),
    (t().streams[profile.stream]||'')+' · '+districtName(profile.district)+' · Z '+profile.z,
    subs,''];
  prefRows().forEach(r=>lines.push(r.n+'. '+r.unicode+' — '+r.courseLocal+' — '+r.universityLocal+
    ' | '+t().cutoff+': '+r.cutoff+' | '+r.chance+' | '+r.ref));
  lines.push('',t().disclaimer,t().developedBy);
  return lines.join('\n');
}
function pdfEscape(s){return String(s).replace(/[^\x20-\x7E]/g,'').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');}
function buildPdf(){
  const rows=prefRows();
  const bookLabel=lang==='ta'?'Tamil book':lang==='si'?'Sinhala book':'English book';
  const perPage=18,pages=[];
  for(let i=0;i<rows.length;i+=perPage)pages.push(rows.slice(i,i+perPage));
  if(!pages.length)pages.push([]);
  const streamsEn={arts:'Arts',commerce:'Commerce',biological:'Biological Science',physical:'Physical Science',engineering_technology:'Engineering Technology',biosystems_technology:'Biosystems Technology'};
  const subs=profile.subjects.filter(s=>s.subject).map(s=>s.subject+' '+s.grade).join(', ');
  const objects=[];const pageIds=[];
  function addObj(content){objects.push(content);return objects.length;}
  const fontId=addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBId=addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  pages.forEach((pageRows,pi)=>{
    let c='BT /F2 15 Tf 36 548 Td ('+pdfEscape(t().pdfTitle)+') Tj ET\n';
    c+='BT /F1 10 Tf 36 530 Td ('+pdfEscape((profile.name||'')+(profile.indexNo?'  Index: '+profile.indexNo:'')+
      '  '+(streamsEn[profile.stream]||'')+'  '+profile.district+'  Z-score: '+profile.z)+') Tj ET\n';
    c+='BT /F1 10 Tf 36 516 Td ('+pdfEscape(subs+'   Date: '+new Date().toISOString().slice(0,10)+
      '   Handbook pages: '+bookLabel)+') Tj ET\n';
    const cols=[[36,'#'],[62,'Uni-Code'],[122,'Course'],[330,'University'],[560,'Cutoff'],[620,'Chance'],[700,'Handbook page']];
    c+='BT /F2 9 Tf ';
    cols.forEach(col=>{c+='1 0 0 1 '+col[0]+' 494 Tm ('+pdfEscape(col[1])+') Tj ';});
    c+='ET\n0.5 w 36 488 m 806 488 l S\n';
    let y=472;
    pageRows.forEach(r=>{
      const vals=[[36,String(r.n)],[62,r.unicode],[122,r.course.slice(0,42)],[330,r.university.slice(0,46)],
        [560,r.cutoff],[620,r.chance],[700,'Req p.'+r.reqPage+' Uni p.'+r.uniPage+' Cut p.'+r.cutPage]];
      c+='BT /F1 9 Tf ';
      vals.forEach(v=>{c+='1 0 0 1 '+v[0]+' '+y+' Tm ('+pdfEscape(v[1])+') Tj ';});
      c+='ET\n';y-=22;
    });
    c+='BT /F1 8 Tf 36 34 Td ('+pdfEscape('Guide only - confirm in the official UGC Handbook 2025/2026 and admission portal.  Page '+(pi+1)+' of '+pages.length+'  Developed by Rashidh Hanaan (0722060030)')+') Tj ET\n';
    const streamId=addObj('<< /Length '+c.length+' >>\nstream\n'+c+'endstream');
    const pageId=addObj('<< /Type /Page /Parent PAGES_ID 0 R /MediaBox [0 0 842 595] /Contents '+streamId+' 0 R /Resources << /Font << /F1 '+fontId+' 0 R /F2 '+fontBId+' 0 R >> >> >>');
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
function downloadPdf(){
  const blob=buildPdf();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='UGC-Preference-List.pdf';
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
function openPrintPage(){
  const rows=prefRows();
  const html='<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+esc(t().pdfTitle)+'</title>'+
  '<style>body{font-family:system-ui,sans-serif;margin:24px;color:#14202e}table{width:100%;border-collapse:collapse}th,td{border:1px solid #b9cddd;padding:7px;text-align:left;font-size:13px}th{background:#e8f2fc}button{min-height:44px;padding:10px 18px}</style></head><body>'+
  '<h2>'+esc(t().pdfTitle)+'</h2><p>'+esc(profile.name||'')+(profile.indexNo?' · '+esc(profile.indexNo):'')+
  ' · '+esc(t().streams[profile.stream]||'')+' · '+esc(districtName(profile.district))+' · Z '+esc(profile.z)+'</p>'+
  '<table><thead><tr><th>#</th><th>Uni-Code</th><th>'+esc(t().course)+'</th><th>'+esc(t().university)+'</th><th>'+esc(t().cutoff)+'</th><th>'+esc(t().chance)+'</th><th>'+esc(t().handbook)+'</th></tr></thead><tbody>'+
  rows.map(r=>'<tr><td>'+r.n+'</td><td><b>'+esc(r.unicode)+'</b></td><td>'+esc(r.courseLocal)+'</td><td>'+esc(r.universityLocal)+'</td><td>'+esc(r.cutoff)+'</td><td>'+esc(r.chance)+'</td><td>'+esc(r.ref)+'</td></tr>').join('')+
  '</tbody></table><p>'+esc(t().disclaimer)+'<br>'+esc(t().developedBy)+'</p>'+
  '<button id="p">Print / Save PDF</button><script>document.getElementById("p").addEventListener("click",function(){window.print();});<\/script></body></html>';
  const url=URL.createObjectURL(new Blob([html],{type:'text/html'}));
  const w=window.open(url,'_blank');
  if(!w)downloadPdf();
}
/* ----- summary image (canvas PNG, WhatsApp-ready) ----- */
function summaryImageData(){
  const err=validateProfile();
  if(err)return {error:err};
  computeResults();
  const sum=summarizeResults(results);
  const topSafe=sum.topSafe.map(u=>{
    const r=resultFor(u);
    return {unicode:u,course:courseName(r.course.code),
      university:uniName(r.offering.university_en),
      cutoff:typeof r.cutoff==='number'?r.cutoff.toFixed(4):'NQC'};
  });
  return {name:profile.name||'',indexNo:profile.indexNo||'',
    stream:t().streams[profile.stream]||'',district:districtName(profile.district),
    z:profile.z,subjects:profile.subjects.map(x=>subjectName(x.subject)+' '+x.grade).join(', '),
    counts:sum.counts,topSafe:topSafe};
}
function wrapText(ctx,text,x,y,maxWidth,lineHeight,maxLines){
  const words=String(text).split(/\s+/);let line='',lines=0;
  for(let i=0;i<words.length;i++){
    const test=line?line+' '+words[i]:words[i];
    if(ctx.measureText(test).width>maxWidth&&line){
      ctx.fillText(line,x,y);y+=lineHeight;lines++;line=words[i];
      if(maxLines&&lines>=maxLines-1){
        let rest=words.slice(i).join(' ');
        while(ctx.measureText(rest+'…').width>maxWidth&&rest.length>4)rest=rest.slice(0,-2);
        ctx.fillText(rest+'…',x,y);return y+lineHeight;
      }
    }else line=test;
  }
  if(line){ctx.fillText(line,x,y);y+=lineHeight;}
  return y;
}
function drawSummaryCanvas(){
  const d=summaryImageData();
  if(d.error)return d;
  const W=1080,H=1350;
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d');
  const grad=ctx.createLinearGradient(0,0,W,360);
  grad.addColorStop(0,'#0a4a8a');grad.addColorStop(1,'#0b6fd0');
  ctx.fillStyle='#f4f8fc';ctx.fillRect(0,0,W,H);
  ctx.fillStyle=grad;ctx.fillRect(0,0,W,330);
  ctx.fillStyle='#ffffff';ctx.textBaseline='alphabetic';
  ctx.font='700 44px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
  let y=wrapText(ctx,t().summaryTitle,64,104,W-128,54,2);
  ctx.font='400 32px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
  ctx.fillText(t().source,64,y+16);
  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(48,286,W-96,H-286-120,28);else ctx.rect(48,286,W-96,H-286-120);
  ctx.fill();
  ctx.strokeStyle='#d8e4f0';ctx.stroke();
  ctx.fillStyle='#14202e';
  y=372;
  ctx.font='800 46px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
  y=wrapText(ctx,d.name||t().summaryTitle,84,y,W-168,56,1);
  ctx.font='400 34px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
  ctx.fillStyle='#43536a';
  const line1=[d.stream,d.district,t().yourZ+': '+d.z].filter(Boolean).join('  ·  ');
  y=wrapText(ctx,line1,84,y+8,W-168,44,2);
  y=wrapText(ctx,d.subjects,84,y+4,W-168,44,2);
  /* counts row */
  const boxes=[[d.counts.eligible,t().eligibleCount,'#e8f2fc','#0a4a8a'],
    [d.counts.safe,t().safe,'#e2f4ea','#137547'],
    [d.counts.borderline,t().borderline,'#fff3d6','#9a6a00'],
    [d.counts.dream,t().dream,'#fde8e6','#b42318']];
  const bw=(W-168-36)/4;const by=y+26;
  boxes.forEach((b,i)=>{
    const x=84+i*(bw+12);
    ctx.fillStyle=b[2];
    ctx.beginPath();
    if(ctx.roundRect)ctx.roundRect(x,by,bw,150,18);else ctx.rect(x,by,bw,150);
    ctx.fill();
    ctx.fillStyle=b[3];ctx.textAlign='center';
    ctx.font='800 54px system-ui,sans-serif';
    ctx.fillText(String(b[0]),x+bw/2,by+68);
    ctx.font='700 25px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
    wrapText(ctx,b[1],x+bw/2-ctx.measureText(b[1]).width/2,by+112,bw-14,30,2);
    ctx.textAlign='left';
  });
  y=by+210;
  ctx.fillStyle='#0a4a8a';
  ctx.font='800 38px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
  ctx.fillText(t().topSafe,84,y);y+=24;
  ctx.fillStyle='#14202e';
  if(!d.topSafe.length){
    ctx.font='400 32px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
    y=wrapText(ctx,t().noSafeYet,84,y+40,W-168,42,3);
  }else{
    d.topSafe.forEach((r,i)=>{
      y+=58;
      ctx.fillStyle='#0b5cad';
      ctx.beginPath();
      if(ctx.roundRect)ctx.roundRect(84,y-40,118,52,12);else ctx.rect(84,y-40,118,52);
      ctx.fill();
      ctx.fillStyle='#ffffff';ctx.font='800 30px system-ui,sans-serif';ctx.textAlign='center';
      ctx.fillText(r.unicode,143,y-4);ctx.textAlign='left';
      ctx.fillStyle='#14202e';
      ctx.font='700 33px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
      const title=r.course+' — '+t().cutoff+' '+r.cutoff;
      y=wrapText(ctx,title,222,y-2,W-222-84,40,1)-6;
      ctx.fillStyle='#5a6b7c';
      ctx.font='400 29px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
      y=wrapText(ctx,r.university,222,y+2,W-222-84,36,1)+8;
    });
  }
  ctx.fillStyle='#5a6b7c';
  ctx.font='400 27px system-ui,"Noto Sans Tamil","Noto Sans Sinhala",sans-serif';
  wrapText(ctx,t().disclaimer,64,H-78,W-128,34,2);
  ctx.fillStyle='#0a4a8a';ctx.font='700 29px system-ui,sans-serif';
  ctx.fillText(t().developedBy,64,H-30);
  return {canvas:canvas,data:d};
}
function summaryText(){
  const d=summaryImageData();
  if(d.error)return '';
  const lines=[t().summaryTitle,(d.name||'')+' · '+d.stream+' · '+d.district+' · Z '+d.z,
    t().eligibleCount+': '+d.counts.eligible+' | '+t().safe+': '+d.counts.safe+
    ' | '+t().borderline+': '+d.counts.borderline+' | '+t().dream+': '+d.counts.dream,
    t().topSafe+':'];
  d.topSafe.forEach(r=>lines.push(r.unicode+' — '+r.course+' — '+r.university+' | '+t().cutoff+': '+r.cutoff));
  lines.push(t().disclaimer,t().developedBy);
  return lines.join('\n');
}
function downloadSummaryImage(){
  const out=drawSummaryCanvas();
  if(out.error){formError=out.error;screen='check';render();return;}
  out.canvas.toBlob(blob=>{
    if(!blob)return;
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='UGC-Course-Summary.png';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    notice=t().imageShared;render();
  },'image/png');
}
function shareSummaryImage(){
  const out=drawSummaryCanvas();
  if(out.error){formError=out.error;screen='check';render();return;}
  out.canvas.toBlob(blob=>{
    const text=summaryText();
    const file=blob&&typeof File!=='undefined'
      ?new File([blob],'UGC-Course-Summary.png',{type:'image/png'}):null;
    if(file&&navigator.canShare&&navigator.canShare({files:[file]})&&navigator.share){
      navigator.share({files:[file],title:t().summaryTitle,text:text})
        .then(()=>{notice=t().imageShared;render();})
        .catch(()=>{});
    }else{
      /* Fallback: download the image + open WhatsApp text share. */
      if(blob){
        const a=document.createElement('a');
        a.href=URL.createObjectURL(blob);
        a.download='UGC-Course-Summary.png';
        document.body.appendChild(a);a.click();a.remove();
        setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      }
      window.open('https://wa.me/?text='+encodeURIComponent(text.slice(0,3500)),'_blank');
    }
  },'image/png');
}
/* ----- events (delegated only) ----- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');if(!el)return;
  const action=el.dataset.action;notice='';
  if(action==='lang'){lang=el.dataset.lang;touchedFields.add('language');persistLocal();queueSave();render();}
  else if(action==='continue'){enterWith(whatsapp);}
  else if(action==='another'){renderGate(true);}
  else if(action==='enter'){const inp=document.getElementById('gate-wa');enterWith(inp?inp.value:'');}
  else if(action==='nav'){screen=el.dataset.screen;if(screen==='courses'&&!validateProfile())computeResults();render();window.scrollTo(0,0);}
  else if(action==='example'){
    profile=Object.assign(profile,{stream:'biological',district:'Colombo',z:'1.9000',
      subjects:[{subject:'Biology',grade:'A'},{subject:'Chemistry',grade:'B'},{subject:'Physics',grade:'C'}]});
    ['stream','district','z','subjects'].forEach(f=>touchedFields.add(f));
    formError='';queueSave();render();
  }
  else if(action==='clear-saved'){
    profile={name:'',indexNo:'',stream:'',district:'',z:'',cgp:'',olEnglish:'',olMaths:'',
      subjects:[{subject:'',grade:''},{subject:'',grade:''},{subject:'',grade:''}]};
    prefs=[];results=[];notice=t().cleared;
    ['name','indexNo','stream','district','z','cgp','olEnglish','olMaths','subjects','preferences'].forEach(f=>touchedFields.add(f));
    queueSave(true);render();
  }
  else if(action==='find'){
    formError=validateProfile();
    if(formError){render();return;}
    computeResults();filter.shown=30;screen='courses';queueSave(true);render();window.scrollTo(0,0);
  }
  else if(action==='chance'){filter.chance=el.dataset.chance;filter.shown=30;render();}
  else if(action==='show-more'){filter.shown+=30;render();}
  else if(action==='details'){
    const u=el.dataset.unicode;
    if(expanded.has(u))expanded.delete(u);else expanded.add(u);
    render();
  }
  else if(action==='toggle-pref'){
    const u=el.dataset.unicode;const i=prefs.indexOf(u);
    if(i>=0)prefs.splice(i,1);
    else if(prefs.length>=125){notice=t().maxReached;screen='list';render();return;}
    else prefs.push(u);
    touchedFields.add('preferences');queueSave();render();
  }
  else if(action==='pref-up'||action==='pref-down'){
    const i=Number(el.dataset.i);const j=action==='pref-up'?i-1:i+1;
    if(j<0||j>=prefs.length)return;
    const tmp=prefs[i];prefs[i]=prefs[j];prefs[j]=tmp;touchedFields.add('preferences');queueSave();render();
  }
  else if(action==='pref-remove'){prefs.splice(Number(el.dataset.i),1);touchedFields.add('preferences');queueSave();render();}
  else if(action==='clear-prefs'){
    if(window.confirm(t().confirmClear)){prefs=[];touchedFields.add('preferences');queueSave(true);render();}
  }
  else if(action==='auto-arrange'){
    const order={dream:0,nqc:1,borderline:2,safe:3};
    prefs=prefs.map((u,i)=>({u:u,i:i,r:resultFor(u)}))
      .sort((a,b)=>((order[a.r?a.r.chance:'nqc']-order[b.r?b.r.chance:'nqc'])||(a.i-b.i)))
      .map(x=>x.u);
    touchedFields.add('preferences');queueSave();render();
  }
  else if(action==='download-pdf'){downloadPdf();}
  else if(action==='download-image'){downloadSummaryImage();}
  else if(action==='share-image'){shareSummaryImage();}
  else if(action==='print-page'){openPrintPage();}
  else if(action==='copy-list'){
    const text=listText();
    const done=()=>{notice=t().copied;render();};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done).catch(()=>fallbackCopy(text,done));
    else fallbackCopy(text,done);
  }
  else if(action==='whatsapp-share'){
    let text=listText();
    if(text.length>3500)text=text.slice(0,3500)+'…';
    window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
  }
});
function fallbackCopy(text,done){
  const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);
  ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();done();
}
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset&&el.dataset.field!==undefined&&el.dataset.field){
    profile[el.dataset.field]=el.value;results=[];
    touchedFields.add(el.dataset.field);queueSave();
    if(el.dataset.field==='stream')render();
  }else if(el.dataset&&el.dataset.subject!==undefined){
    profile.subjects[Number(el.dataset.subject)].subject=el.value;results=[];
    touchedFields.add('subjects');queueSave();
  }else if(el.dataset&&el.dataset.grade!==undefined){
    profile.subjects[Number(el.dataset.grade)].grade=el.value;results=[];
    touchedFields.add('subjects');queueSave();
  }else if(el.dataset&&el.dataset.filter==='q'){
    filter.q=el.value;filter.shown=30;
    const pos=el.selectionStart;render();
    const inp=document.getElementById('f-q');if(inp){inp.focus();try{inp.setSelectionRange(pos,pos);}catch(err){}}
  }
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.dataset&&el.dataset.filter){
    const k=el.dataset.filter;
    if(k==='showIneligible')filter.showIneligible=el.checked;
    else if(k!=='q')filter[k]=el.value;
    filter.shown=30;render();
  }
});
window.addEventListener('online',()=>{if(syncPending)flushSave();});
/* ----- init ----- */
restoreLocal();
document.getElementById('app').innerHTML='<div class="gate"><div class="gate-card"><p><span class="spinner dark"></span> '+esc(t().loading)+'</p></div></div>';
Promise.all([
  fetch('data/config.json').then(r=>r.json()).catch(()=>({googleSheetsWebAppUrl:'',announcement:''})),
  fetch('data/data.json').then(r=>r.json()),
  fetch('data/translations.json').then(r=>r.json())
]).then(([config,data,trans])=>{
  CONFIG=config||CONFIG;DATA=data;TRANS=trans;
  prefs=prefs.filter(u=>DATA.offerings.some(o=>o.unicode===u)).slice(0,125);
  loadAnnouncement();
  /* retry a save that failed in an earlier session */
  const pending=store('ugc-guide-pending-save');
  if(pending&&backendUrl()&&whatsapp){syncPending=true;setTimeout(flushSave,1500);}
  renderGate(false);
}).catch(()=>{
  document.getElementById('app').innerHTML='<div class="gate"><div class="gate-card"><p class="err">'+esc(t().loadErr)+'</p></div></div>';
});
}
