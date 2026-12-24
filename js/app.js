'use strict';
/* A/L University Course Selection Guide — student page.
   Data: data/data.json (UGC Handbook 2025/2026 + 2025/2026 cutoffs),
   data/trend.json (5-year minimum Z-scores 2021/2022–2025/2026),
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
find:'Find my courses',
errStream:'Please select your stream.',errDistrict:'Please select your district.',errZ:'Please enter your Z-score.',
errSubjects:'Please select 3 different subjects with grades.',errCgp:'Common General Paper % must be between 0 and 100.',
streams:{arts:'Arts',commerce:'Commerce',biological:'Biological Science',physical:'Physical Science',engineering_technology:'Engineering Technology',biosystems_technology:'Biosystems Technology'},
coursesTitle:'Courses you can apply for',eligibleCount:'Eligible Uni-Codes',safe:'Safe',borderline:'Borderline',dream:'High Target',nqc:'NQC',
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
autoArrange:'Auto-arrange: High Target → Borderline → Safe',
autoNote:'Auto-arrange keeps your order inside each group. Remember: true preference order matters most — UGC selects in the order you give.',
warnNoSafe:'Warning: no Safe course in your list. Add some Safe courses as backup.',
warnOnlyHighTarget:'Warning: your list has only High Target courses. Add Borderline and Safe courses too.',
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
find:'என் பாடநெறிகளைக் கண்டறி',
errStream:'உங்கள் பிரிவைத் தெரிவு செய்யவும்.',errDistrict:'உங்கள் மாவட்டத்தைத் தெரிவு செய்யவும்.',errZ:'உங்கள் Z-புள்ளியை உள்ளிடவும்.',
errSubjects:'தரங்களுடன் 3 வெவ்வேறு பாடங்களைத் தெரிவு செய்யவும்.',errCgp:'பொது அறிவுப் பத்திரம் % 0–100 இடையில் இருக்க வேண்டும்.',
streams:{arts:'கலைப் பிரிவு',commerce:'வர்த்தகப் பிரிவு',biological:'உயிரியல் விஞ்ஞானப் பிரிவு',physical:'பௌதிக விஞ்ஞானப் பிரிவு',engineering_technology:'பொறியியல் தொழில்நுட்பப் பிரிவு',biosystems_technology:'உயிர்முறைமைத் தொழில்நுட்பப் பிரிவு'},
coursesTitle:'நீங்கள் விண்ணப்பிக்கக்கூடிய பாடநெறிகள்',eligibleCount:'தகுதியான Uni-Code கள்',safe:'பாதுகாப்பானது',borderline:'எல்லையில்',dream:'உயர் இலக்கு',nqc:'NQC',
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
autoArrange:'தானாக வரிசைப்படுத்து: உயர் இலக்கு → எல்லையில் → பாதுகாப்பானது',
autoNote:'ஒவ்வொரு குழுவினுள்ளும் உங்கள் வரிசை அப்படியே இருக்கும். நினைவில் கொள்ளவும்: உண்மையான விருப்ப வரிசையே முக்கியம் — நீங்கள் கொடுக்கும் வரிசையிலேயே தெரிவு நடக்கும்.',
warnNoSafe:'எச்சரிக்கை: உங்கள் பட்டியலில் பாதுகாப்பான பாடநெறி இல்லை. பின்னணியாகச் சில பாதுகாப்பான பாடநெறிகளைச் சேர்க்கவும்.',
warnOnlyHighTarget:'எச்சரிக்கை: உங்கள் பட்டியலில் உயர் இலக்குப் பாடநெறிகள் மட்டுமே உள்ளன. எல்லையில் மற்றும் பாதுகாப்பான பாடநெறிகளையும் சேர்க்கவும்.',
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
find:'මගේ පාඨමාලා සොයන්න',
errStream:'කරුණාකර ඔබේ ධාරාව තෝරන්න.',errDistrict:'කරුණාකර ඔබේ දිස්ත්‍රික්කය තෝරන්න.',errZ:'කරුණාකර ඔබේ Z-ලකුණ ඇතුළත් කරන්න.',
errSubjects:'සාමාර්ථ සමඟ වෙනස් විෂයන් 3ක් තෝරන්න.',errCgp:'සාමාන්‍ය දැනුම % 0–100 අතර විය යුතුය.',
streams:{arts:'කලා ධාරාව',commerce:'වාණිජ ධාරාව',biological:'ජීව විද්‍යා ධාරාව',physical:'භෞතික විද්‍යා ධාරාව',engineering_technology:'ඉංජිනේරු තාක්ෂණ ධාරාව',biosystems_technology:'ජෛව පද්ධති තාක්ෂණ ධාරාව'},
coursesTitle:'ඔබට අයදුම් කළ හැකි පාඨමාලා',eligibleCount:'සුදුසු Uni-Code',safe:'ආරක්ෂිතයි',borderline:'ආසන්නයි',dream:'ඉහළ ඉලක්කය',nqc:'NQC',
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
autoArrange:'ස්වයංක්‍රීයව සකසන්න: ඉහළ ඉලක්කය → ආසන්න → ආරක්ෂිත',
autoNote:'එක් එක් කාණ්ඩය තුළ ඔබේ පිළිවෙළ එලෙසම පවතී. මතක තබා ගන්න: සැබෑ කැමැත්ත පිළිවෙළයි වැදගත්ම — ඔබ දෙන පිළිවෙළටම තේරීම සිදු වේ.',
warnNoSafe:'අවවාදයයි: ඔබේ ලැයිස්තුවේ ආරක්ෂිත පාඨමාලාවක් නැත. උපස්ථ ලෙස ආරක්ෂිත පාඨමාලා කිහිපයක් එක් කරන්න.',
warnOnlyHighTarget:'අවවාදයයි: ඔබේ ලැයිස්තුවේ ඇත්තේ ඉහළ ඉලක්ක පාඨමාලා පමණි. ආසන්න සහ ආරක්ෂිත පාඨමාලාද එක් කරන්න.',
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
g12t:'Safe, Borderline and High Target',g12:'Safe: your Z-score is at least 0.05 above last year’s cutoff. Borderline: your Z-score is within 0.05 of the cutoff. High Target: your Z-score is more than 0.05 below the cutoff — harder, but still worth applying if you are eligible, because cutoffs change every year. NQC: there was no cutoff last year.',
compare:'Compare',compareOn:'In compare ✓',compareTitle:'Compare courses',compareView:'View compare',compareClear:'Clear compare',compareClose:'Close',
compareMax:'You can compare up to 3 courses. Remove one first.',compareBarText:'{count} of 3 courses selected to compare',
compareEmpty:'Tap Compare on course cards to select up to 3 courses.',status:'Eligibility',
aptitudeYes:'Yes — aptitude / practical test',aptitudeNo:'No',
whyNot:'Why not eligible?',whyCheck:'Condition to check',hideWhy:'Hide reasons',
reasonStreamExact:'Required stream: {required}. Your stream: {yours}.',
reasonMissingSubject:'Required subject missing: {subject} (at least {grade}).',
reasonGradeLow:'{subject}: required at least {required}, your grade is {yours}.',
reasonAnyOf:'You need {count} subject(s) with at least {grade} from: {subjects}. You have {have}.',
reasonPatternExact:'Grade pattern required: {pattern}. Your grades: {grades}.',
reasonMinPass:'At least S grades in 3 subjects are needed. Your grades: {grades}.',
reasonSubjectCombo:'Your subjects cannot cover all the required subjects and groups at the required grades at the same time.',
reasonSpecialCombo:'Your subject combination does not match an allowed combination for this course. Allowed: {combos}. Your subjects: {yours}.',
reasonSpecialBasket:'You need at least one Basket 01 subject, or at least two language subjects, with at least S in all 3 subjects. Check the basket rules in the handbook.',
reasonSpecial107:'Allowed: Biological/Physical Science stream with S in 3 of {science}; or Commerce stream with at least 2 of {commerce} — with at least S in all 3 subjects.',
reasonSpecial064:'Allowed: {bio} and {chem} with the third subject from {subjects}; or {maths} with {chem} or {phys} — with at least S in all 3 subjects.',
reasonCheckGeneric:'Your stream and subjects pass the first check, but this course has a special condition. Confirm the handbook requirement below before applying.',
reasonOlGrade:'O/L {subject}: required at least {required}, your grade is {yours}.',
reasonOlUnknown:'O/L {subject}: at least {required} is required. Enter your O/L grade on the Check page and confirm it.',
reasonOlCheck:'Check the O/L requirement for this course in the handbook requirement below.',
olEnglishName:'English',olMathsName:'Mathematics',
directTitle:'Add by Uni-Code',directLabel:'Uni-Code',directPlaceholder:'e.g. 001A',directAdd:'Add',
directEmpty:'Enter a Uni-Code first.',directNotFound:'Uni-Code {code} was not found. Check the code and try again.',
directDuplicate:'{code} is already in your list.',directNeedProfile:'Fill in your details on the Check page first, then add by Uni-Code.',
directWarnNotEligible:'{code} — {course}: based on your details, you are not eligible for this course.',
directWarnCheck:'{code} — {course}: this course has a condition to check before you apply.',
directAddAnyway:'Add anyway',directCancel:'Cancel',directAdded:'{code} added to your list ✓',
aptCheckTitle:'Aptitude test checklist',aptDate:'Test date',aptDateTba:'Date to be announced',aptNote:'Note',
aptUniCodes:'Uni-Codes in your list',aptNoneList:'No course in your list needs an aptitude test.',
aptGuideGeneral:'Some courses need an aptitude / practical test. When you add such a course to My List, it will appear in this checklist with its test date when announced. Apply for the test on time and check the handbook page.',
deadlineTitle:'Application deadline',deadlineOn:'Deadline: {date}',deadlineDays:'{days} days left',
deadlineOneDay:'1 day left',deadlineToday:'Last day — the deadline is today',deadlineExpired:'The deadline has passed',
guidanceTitle:'Request guidance',guidanceIntro:'Ask your teacher to guide you on your course choices. Your WhatsApp number is sent with your request.',
guidanceNoteLabel:'Note for your teacher (optional)',guidancePlaceholder:'Write your question for your teacher…',
guidanceSend:'Request guidance',guidanceSending:'Sending…',
guidanceSent:'Guidance request sent ✓ Your teacher can contact you on WhatsApp.',
guidanceSavedDevice:'Saved on this device. Your teacher has not received it yet — it will be sent when the system is connected.'});
Object.assign(I18N.ta,{welcomeBack:'மீண்டும் வரவேற்கிறோம்! உங்கள் சேமித்த விபரங்களும் விருப்பப் பட்டியலும் ஏற்றப்பட்டன.',
g12t:'பாதுகாப்பானது, எல்லையில், உயர் இலக்கு',g12:'பாதுகாப்பானது: உங்கள் Z-புள்ளி கடந்த ஆண்டு வெட்டுப்புள்ளியைவிடக் குறைந்தது 0.05 அதிகம். எல்லையில்: உங்கள் Z-புள்ளி வெட்டுப்புள்ளியிலிருந்து 0.05 இற்குள் உள்ளது. உயர் இலக்கு: உங்கள் Z-புள்ளி வெட்டுப்புள்ளியைவிட 0.05 இற்கு மேல் குறைவு — கடினம்; ஆனால் தகுதி இருந்தால் விண்ணப்பிப்பது நல்லது, ஏனெனில் வெட்டுப்புள்ளிகள் ஒவ்வோர் ஆண்டும் மாறும். NQC: கடந்த ஆண்டு வெட்டுப்புள்ளி இல்லை.',
compare:'ஒப்பிடு',compareOn:'ஒப்பீட்டில் உள்ளது ✓',compareTitle:'பாடநெறிகளை ஒப்பிடு',compareView:'ஒப்பீட்டைப் பார்',compareClear:'ஒப்பீட்டை அழி',compareClose:'மூடு',
compareMax:'அதிகபட்சம் 3 பாடநெறிகளை ஒப்பிடலாம். முதலில் ஒன்றை நீக்கவும்.',compareBarText:'ஒப்பிட 3 இல் {count} பாடநெறிகள் தெரிவு செய்யப்பட்டன',
compareEmpty:'அதிகபட்சம் 3 பாடநெறிகளைத் தெரிவு செய்ய பாடநெறி அட்டைகளில் ஒப்பிடு என்பதை அழுத்தவும்.',status:'தகுதி நிலை',
aptitudeYes:'ஆம் — திறன் / செய்முறைப் பரீட்சை',aptitudeNo:'இல்லை',
whyNot:'ஏன் தகுதியில்லை?',whyCheck:'சரிபார்க்க வேண்டிய நிபந்தனை',hideWhy:'காரணங்களை மறை',
reasonStreamExact:'தேவையான பிரிவு: {required}. உங்கள் பிரிவு: {yours}.',
reasonMissingSubject:'தேவையான பாடம் இல்லை: {subject} (குறைந்தது {grade}).',
reasonGradeLow:'{subject}: குறைந்தது {required} தேவை; உங்கள் தரம் {yours}.',
reasonAnyOf:'பின்வருவனவற்றிலிருந்து குறைந்தது {grade} தரத்துடன் {count} பாடம்/பாடங்கள் தேவை: {subjects}. உங்களிடம் {have} உள்ளது.',
reasonPatternExact:'தேவையான தர முறை: {pattern}. உங்கள் தரங்கள்: {grades}.',
reasonMinPass:'3 பாடங்களில் குறைந்தது S தரங்கள் தேவை. உங்கள் தரங்கள்: {grades}.',
reasonSubjectCombo:'தேவையான அனைத்துப் பாடங்களையும் குழுக்களையும் தேவையான தரங்களில் ஒரே நேரத்தில் உங்கள் பாடங்களால் நிறைவு செய்ய முடியாது.',
reasonSpecialCombo:'உங்கள் பாடச் சேர்க்கை இந்தப் பாடநெறிக்கு அனுமதிக்கப்பட்ட சேர்க்கையுடன் பொருந்தவில்லை. அனுமதிக்கப்பட்டவை: {combos}. உங்கள் பாடங்கள்: {yours}.',
reasonSpecialBasket:'குறைந்தது ஒரு Basket 01 பாடம் அல்லது குறைந்தது இரண்டு மொழிப் பாடங்கள், 3 பாடங்களிலும் குறைந்தது S தரத்துடன் தேவை. கைநூலில் basket விதிகளைச் சரிபார்க்கவும்.',
reasonSpecial107:'அனுமதிக்கப்பட்டவை: உயிரியல்/பௌதிக விஞ்ஞானப் பிரிவில் {science} ஆகியவற்றில் 3 பாடங்களில் S; அல்லது வர்த்தகப் பிரிவில் {commerce} ஆகியவற்றில் குறைந்தது 2 — 3 பாடங்களிலும் குறைந்தது S தரத்துடன்.',
reasonSpecial064:'அனுமதிக்கப்பட்டவை: {bio} மற்றும் {chem} உடன் மூன்றாவது பாடம் {subjects} ஆகியவற்றிலிருந்து; அல்லது {maths} உடன் {chem} அல்லது {phys} — 3 பாடங்களிலும் குறைந்தது S தரத்துடன்.',
reasonCheckGeneric:'உங்கள் பிரிவும் பாடங்களும் முதல் சரிபார்ப்பில் தேறுகின்றன; ஆனால் இந்தப் பாடநெறிக்குச் சிறப்பு நிபந்தனை உள்ளது. விண்ணப்பிக்கும் முன் கீழே உள்ள கைநூல் தேவையை உறுதிப்படுத்தவும்.',
reasonOlGrade:'சா/த {subject}: குறைந்தது {required} தேவை; உங்கள் தரம் {yours}.',
reasonOlUnknown:'சா/த {subject}: குறைந்தது {required} தேவை. சரிபார் பக்கத்தில் உங்கள் சா/த தரத்தை உள்ளிட்டு உறுதிப்படுத்தவும்.',
reasonOlCheck:'இந்தப் பாடநெறிக்கான சா/த தேவையைக் கீழே உள்ள கைநூல் தேவையில் சரிபார்க்கவும்.',
olEnglishName:'ஆங்கிலம்',olMathsName:'கணிதம்',
directTitle:'Uni-Code மூலம் சேர்',directLabel:'Uni-Code',directPlaceholder:'எ.கா. 001A',directAdd:'சேர்',
directEmpty:'முதலில் Uni-Code ஐ உள்ளிடவும்.',directNotFound:'Uni-Code {code} காணப்படவில்லை. குறியீட்டைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.',
directDuplicate:'{code} ஏற்கனவே உங்கள் பட்டியலில் உள்ளது.',directNeedProfile:'முதலில் சரிபார் பக்கத்தில் உங்கள் விபரங்களை நிரப்பவும்; பின்னர் Uni-Code மூலம் சேர்க்கவும்.',
directWarnNotEligible:'{code} — {course}: உங்கள் விபரங்களின்படி, இந்தப் பாடநெறிக்கு நீங்கள் தகுதி பெறவில்லை.',
directWarnCheck:'{code} — {course}: விண்ணப்பிக்கும் முன் இந்தப் பாடநெறியில் சரிபார்க்க வேண்டிய நிபந்தனை உள்ளது.',
directAddAnyway:'எப்படியும் சேர்',directCancel:'இரத்து செய்',directAdded:'{code} உங்கள் பட்டியலில் சேர்க்கப்பட்டது ✓',
aptCheckTitle:'திறன் பரீட்சைச் சரிபார்ப்புப் பட்டியல்',aptDate:'பரீட்சைத் திகதி',aptDateTba:'திகதி அறிவிக்கப்படும்',aptNote:'குறிப்பு',
aptUniCodes:'உங்கள் பட்டியலில் உள்ள Uni-Code கள்',aptNoneList:'உங்கள் பட்டியலில் உள்ள எந்தப் பாடநெறிக்கும் திறன் பரீட்சை தேவையில்லை.',
aptGuideGeneral:'சில பாடநெறிகளுக்குத் திறன் / செய்முறைப் பரீட்சை தேவை. அத்தகைய பாடநெறியை என் பட்டியலில் சேர்த்தால், அது இந்தச் சரிபார்ப்புப் பட்டியலில் அறிவிக்கப்படும் போது பரீட்சைத் திகதியுடன் தோன்றும். உரிய நேரத்தில் பரீட்சைக்கு விண்ணப்பித்துக் கைநூல் பக்கத்தைச் சரிபார்க்கவும்.',
deadlineTitle:'விண்ணப்ப இறுதித் திகதி',deadlineOn:'இறுதித் திகதி: {date}',deadlineDays:'{days} நாட்கள் மீதமுள்ளன',
deadlineOneDay:'1 நாள் மீதமுள்ளது',deadlineToday:'இறுதி நாள் — இன்றே இறுதித் திகதி',deadlineExpired:'இறுதித் திகதி கடந்துவிட்டது',
guidanceTitle:'வழிகாட்டலைக் கோரவும்',guidanceIntro:'உங்கள் பாடநெறித் தெரிவுகளில் வழிகாட்டுமாறு உங்கள் ஆசிரியரிடம் கேளுங்கள். உங்கள் WhatsApp எண் உங்கள் கோரிக்கையுடன் அனுப்பப்படும்.',
guidanceNoteLabel:'உங்கள் ஆசிரியருக்கான குறிப்பு (விருப்பம்)',guidancePlaceholder:'உங்கள் ஆசிரியருக்கான கேள்வியை எழுதவும்…',
guidanceSend:'வழிகாட்டலைக் கோரவும்',guidanceSending:'அனுப்புகிறது…',
guidanceSent:'வழிகாட்டல் கோரிக்கை அனுப்பப்பட்டது ✓ உங்கள் ஆசிரியர் WhatsApp இல் உங்களைத் தொடர்பு கொள்ள முடியும்.',
guidanceSavedDevice:'இந்தச் சாதனத்தில் சேமிக்கப்பட்டது. உங்கள் ஆசிரியருக்கு இன்னும் கிடைக்கவில்லை — முறைமை இணைக்கப்படும் போது அனுப்பப்படும்.'});
Object.assign(I18N.si,{welcomeBack:'නැවත සාදරයෙන් පිළිගනිමු! ඔබේ සුරැකි විස්තර සහ කැමැත්ත ලැයිස්තුව පූරණය විය.',
g12t:'ආරක්ෂිතයි, ආසන්නයි සහ ඉහළ ඉලක්කය',g12:'ආරක්ෂිතයි: ඔබේ Z-ලකුණ පසුගිය වසරේ කඩඉම් ලකුණට වඩා අවම වශයෙන් 0.05ක් වැඩිය. ආසන්නයි: ඔබේ Z-ලකුණ කඩඉම් ලකුණේ සිට 0.05ක් ඇතුළතය. ඉහළ ඉලක්කය: ඔබේ Z-ලකුණ කඩඉම් ලකුණට වඩා 0.05කට වඩා අඩුය — අපහසුය; නමුත් ඔබ සුදුසු නම් අයදුම් කිරීම වටී, මන්ද කඩඉම් ලකුණු සෑම වසරකම වෙනස් වේ. NQC: පසුගිය වසරේ කඩඉම් ලකුණක් නොතිබුණි.',
compare:'සසඳන්න',compareOn:'සැසඳීමේ ඇත ✓',compareTitle:'පාඨමාලා සසඳන්න',compareView:'සැසඳීම බලන්න',compareClear:'සැසඳීම මකන්න',compareClose:'වසන්න',
compareMax:'උපරිම පාඨමාලා 3ක් සැසඳිය හැක. පළමුව එකක් ඉවත් කරන්න.',compareBarText:'සැසඳීමට පාඨමාලා 3න් {count}ක් තෝරා ඇත',
compareEmpty:'උපරිම පාඨමාලා 3ක් තේරීමට පාඨමාලා කාඩ්පත්වල සසඳන්න ඔබන්න.',status:'සුදුසුකම් තත්ත්වය',
aptitudeYes:'ඔව් — යෝග්‍යතා / ප්‍රායෝගික පරීක්ෂණය',aptitudeNo:'නැත',
whyNot:'සුදුසු නොවන්නේ ඇයි?',whyCheck:'පරීක්ෂා කළ යුතු කොන්දේසිය',hideWhy:'හේතු සඟවන්න',
reasonStreamExact:'අවශ්‍ය ධාරාව: {required}. ඔබේ ධාරාව: {yours}.',
reasonMissingSubject:'අවශ්‍ය විෂය නැත: {subject} (අවම {grade}).',
reasonGradeLow:'{subject}: අවම {required} අවශ්‍යයි; ඔබේ සාමාර්ථය {yours}.',
reasonAnyOf:'පහත ඒවායින් අවම {grade} සාමාර්ථය සහිත විෂය/විෂයන් {count}ක් අවශ්‍යයි: {subjects}. ඔබට ඇත්තේ {have}කි.',
reasonPatternExact:'අවශ්‍ය සාමාර්ථ රටාව: {pattern}. ඔබේ සාමාර්ථ: {grades}.',
reasonMinPass:'විෂයන් 3කින් අවම S සාමාර්ථ අවශ්‍යයි. ඔබේ සාමාර්ථ: {grades}.',
reasonSubjectCombo:'අවශ්‍ය සියලු විෂයන් සහ කාණ්ඩ අවශ්‍ය සාමාර්ථවලින් එකවර ඔබේ විෂයන්ගෙන් සපුරාලිය නොහැක.',
reasonSpecialCombo:'ඔබේ විෂය සංයෝජනය මෙම පාඨමාලාවට අවසර ලත් සංයෝජනයකට නොගැලපේ. අවසර ලත් ඒවා: {combos}. ඔබේ විෂයන්: {yours}.',
reasonSpecialBasket:'අවම වශයෙන් එක් Basket 01 විෂයක් හෝ අවම වශයෙන් භාෂා විෂයන් දෙකක්, විෂයන් 3ම අවම S සාමාර්ථය සහිතව අවශ්‍යයි. අත්පොතේ basket නීති පරීක්ෂා කරන්න.',
reasonSpecial107:'අවසර ලත් ඒවා: ජීව/භෞතික විද්‍යා ධාරාවේ {science} යන ඒවායින් විෂයන් 3ක S; නැතහොත් වාණිජ ධාරාවේ {commerce} යන ඒවායින් අවම 2ක් — විෂයන් 3ම අවම S සාමාර්ථය සහිතව.',
reasonSpecial064:'අවසර ලත් ඒවා: {bio} සහ {chem} සමඟ තුන්වන විෂය {subjects} යන ඒවායින්; නැතහොත් {maths} සමඟ {chem} හෝ {phys} — විෂයන් 3ම අවම S සාමාර්ථය සහිතව.',
reasonCheckGeneric:'ඔබේ ධාරාව සහ විෂයන් පළමු පරීක්ෂාව සමත් වේ; නමුත් මෙම පාඨමාලාවට විශේෂ කොන්දේසියක් ඇත. අයදුම් කිරීමට පෙර පහත අත්පොත අවශ්‍යතාව තහවුරු කරන්න.',
reasonOlGrade:'සා/පෙළ {subject}: අවම {required} අවශ්‍යයි; ඔබේ සාමාර්ථය {yours}.',
reasonOlUnknown:'සා/පෙළ {subject}: අවම {required} අවශ්‍යයි. පරීක්ෂා කරන්න පිටුවේ ඔබේ සා/පෙළ සාමාර්ථය ඇතුළත් කර තහවුරු කරන්න.',
reasonOlCheck:'මෙම පාඨමාලාව සඳහා සා/පෙළ අවශ්‍යතාව පහත අත්පොත අවශ්‍යතාවෙන් පරීක්ෂා කරන්න.',
olEnglishName:'ඉංග්‍රීසි',olMathsName:'ගණිතය',
directTitle:'Uni-Code එකෙන් එක් කරන්න',directLabel:'Uni-Code',directPlaceholder:'උදා. 001A',directAdd:'එක් කරන්න',
directEmpty:'පළමුව Uni-Code එකක් ඇතුළත් කරන්න.',directNotFound:'Uni-Code {code} හමු නොවීය. කේතය පරීක්ෂා කර නැවත උත්සාහ කරන්න.',
directDuplicate:'{code} දැනටමත් ඔබේ ලැයිස්තුවේ ඇත.',directNeedProfile:'පළමුව පරීක්ෂා කරන්න පිටුවේ ඔබේ විස්තර පුරවන්න; ඉන්පසු Uni-Code එකෙන් එක් කරන්න.',
directWarnNotEligible:'{code} — {course}: ඔබේ විස්තර අනුව, ඔබ මෙම පාඨමාලාවට සුදුසු නැත.',
directWarnCheck:'{code} — {course}: අයදුම් කිරීමට පෙර මෙම පාඨමාලාවේ පරීක්ෂා කළ යුතු කොන්දේසියක් ඇත.',
directAddAnyway:'කෙසේ හෝ එක් කරන්න',directCancel:'අවලංගු කරන්න',directAdded:'{code} ඔබේ ලැයිස්තුවට එක් කළා ✓',
aptCheckTitle:'යෝග්‍යතා පරීක්ෂණ පරීක්ෂා ලැයිස්තුව',aptDate:'පරීක්ෂණ දිනය',aptDateTba:'දිනය නිවේදනය කෙරේ',aptNote:'සටහන',
aptUniCodes:'ඔබේ ලැයිස්තුවේ Uni-Code',aptNoneList:'ඔබේ ලැයිස්තුවේ කිසිදු පාඨමාලාවකට යෝග්‍යතා පරීක්ෂණයක් අවශ්‍ය නැත.',
aptGuideGeneral:'සමහර පාඨමාලාවලට යෝග්‍යතා / ප්‍රායෝගික පරීක්ෂණයක් අවශ්‍යයි. එවැනි පාඨමාලාවක් මගේ ලැයිස්තුවට එක් කළ විට, නිවේදනය කළ පසු එහි පරීක්ෂණ දිනය සමඟ එය මෙම පරීක්ෂා ලැයිස්තුවේ පෙන්වයි. නියමිත වේලාවට පරීක්ෂණයට අයදුම් කර අත්පොත පිටුව පරීක්ෂා කරන්න.',
deadlineTitle:'අයදුම්පත් අවසන් දිනය',deadlineOn:'අවසන් දිනය: {date}',deadlineDays:'දින {days}ක් ඉතිරියි',
deadlineOneDay:'දින 1ක් ඉතිරියි',deadlineToday:'අවසන් දිනය — අදයි අවසන් දිනය',deadlineExpired:'අවසන් දිනය පසු වී ඇත',
guidanceTitle:'මඟ පෙන්වීම ඉල්ලන්න',guidanceIntro:'ඔබේ පාඨමාලා තේරීම් පිළිබඳව මඟ පෙන්වන ලෙස ඔබේ ගුරුතුමාගෙන් ඉල්ලන්න. ඔබේ WhatsApp අංකය ඔබේ ඉල්ලීම සමඟ යවනු ලැබේ.',
guidanceNoteLabel:'ඔබේ ගුරුතුමාට සටහන (අත්‍යවශ්‍ය නොවේ)',guidancePlaceholder:'ඔබේ ගුරුතුමාට ඔබේ ප්‍රශ්නය ලියන්න…',
guidanceSend:'මඟ පෙන්වීම ඉල්ලන්න',guidanceSending:'යවමින්…',
guidanceSent:'මඟ පෙන්වීමේ ඉල්ලීම යැව්වා ✓ ඔබේ ගුරුතුමාට WhatsApp හරහා ඔබව සම්බන්ධ කර ගත හැක.',
guidanceSavedDevice:'මෙම උපාංගයේ සුරැකුණි. ඔබේ ගුරුතුමාට තවම ලැබී නැත — පද්ධතිය සම්බන්ධ වූ විට යවනු ලැබේ.'});
/* v1.4: 5-year minimum Z-score trend in course details */
Object.assign(I18N.en,{trendTitle:'5-year minimum Z-score',trendDistrict:'District: {district}',
trendYear:'Year',trendCutoff:'Cutoff',trendChange:'Change',trendSourcePage:'Source page',
trendYourZ:'Your Z-score',trendNotOffered:'Not in this year',
trendUnavailable:'5-year data is not available for this course.',
trendNote:'Past cutoffs are a guide only — they change every year. Source: UGC minimum Z-score tables.'});
Object.assign(I18N.ta,{trendTitle:'5 ஆண்டு குறைந்தபட்ச Z-புள்ளி',trendDistrict:'மாவட்டம்: {district}',
trendYear:'ஆண்டு',trendCutoff:'வெட்டுப்புள்ளி',trendChange:'மாற்றம்',trendSourcePage:'மூலப் பக்கம்',
trendYourZ:'உங்கள் Z-புள்ளி',trendNotOffered:'இந்த ஆண்டில் இல்லை',
trendUnavailable:'இந்தப் பாடநெறிக்கு 5 ஆண்டு தரவு கிடைக்கவில்லை.',
trendNote:'கடந்த வெட்டுப்புள்ளிகள் வழிகாட்டி மட்டுமே — ஒவ்வோர் ஆண்டும் மாறும். மூலம்: ப.மா.ஆ. குறைந்தபட்ச Z-புள்ளி அட்டவணைகள்.'});
Object.assign(I18N.si,{trendTitle:'වසර 5ක අවම Z-ලකුණ',trendDistrict:'දිස්ත්‍රික්කය: {district}',
trendYear:'වසර',trendCutoff:'කඩඉම් ලකුණ',trendChange:'වෙනස',trendSourcePage:'මූලාශ්‍ර පිටුව',
trendYourZ:'ඔබේ Z-ලකුණ',trendNotOffered:'මෙම වසරේ නැත',
trendUnavailable:'මෙම පාඨමාලාව සඳහා වසර 5ක දත්ත නොමැත.',
trendNote:'පසුගිය කඩඉම් ලකුණු මාර්ගෝපදේශයක් පමණි — සෑම වසරකම වෙනස් වේ. මූලාශ්‍රය: වි.ප්‍ර.කො. අවම Z-ලකුණු වගු.'});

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
/* Structured reason details (codes only; rendered trilingually in the UI).
   Eligibility outcomes below are unchanged from v1.1. */
function gradesLabel(subs){return subs.map(x=>x.subject+' '+x.grade).join(', ');}
function structuredDetails(course,subs){
  const details=[];
  (course.required_subjects||[]).forEach(r=>{
    const mine=subs.find(x=>x.subject===r.subject);
    if(!mine)details.push({code:'missing_subject',subject:r.subject,minGrade:r.min_grade||'S'});
    else if(gradeRank(mine.grade)<gradeRank(r.min_grade||'S'))
      details.push({code:'grade_low',subject:r.subject,required:r.min_grade||'S',yours:mine.grade});
  });
  (course.any_of_groups||[]).forEach(g=>{
    const have=subs.filter(x=>(g.subjects||[]).indexOf(x.subject)>=0&&
      gradeRank(x.grade)>=gradeRank(g.min_grade||'S')).length;
    if(have<(g.count||1))details.push({code:'any_of',subjects:(g.subjects||[]).slice(),
      count:g.count||1,minGrade:g.min_grade||'S',have:have});
  });
  return details;
}
function specialDetails(course,profile,subs){
  const names=subs.map(x=>x.subject);
  const has=n=>names.indexOf(n)>=0;
  const allS=subs.length===3&&subs.every(x=>gradeRank(x.grade)>=1);
  const details=[];
  const streamDetail=req=>{if(req.indexOf(profile.stream)<0)
    details.push({code:'stream',required:req.slice(),yours:profile.stream});};
  const code=course.code;
  if(code==='019'||code==='112'||code==='128'){
    const basket=names.some(n=>BASKET01.indexOf(n)>=0);
    const langs=names.filter(n=>LANGUAGE_SUBJECTS.indexOf(n)>=0).length;
    if(!basket&&langs<2)details.push({code:'special_basket'});
  }else if(code==='021')streamDetail(['arts','commerce']);
  else if(code==='129'||code==='130')streamDetail(['biological']);
  else if(code==='111'||code==='142')streamDetail(['arts','biological','physical']);
  else if(code==='109')streamDetail(['physical','commerce']);
  else if(code==='092'){
    if(profile.stream==='arts'){
      if(!(has('Economics')||has('Geography')||has('Business Statistics')))
        details.push({code:'any_of',subjects:['Economics','Geography','Business Statistics'],count:1,minGrade:'S',have:0});
    }else streamDetail(['commerce','biological','physical','arts']);
  }else if(code==='107')details.push({code:'special_107'});
  else if(code==='056')details.push({code:'special_combo',yours:names.slice(),
    combos:[['Chemistry','Combined Mathematics','Physics'],['Accounting','Business Studies','Economics']]});
  else if(code==='064'||code==='065')details.push({code:'special_064',subjects:code==='064'
    ?['Agricultural Science','Higher Mathematics','Mathematics','Combined Mathematics','Physics']
    :['Higher Mathematics','Mathematics','Combined Mathematics','Physics']});
  else if(code==='135')details.push({code:'special_combo',yours:names.slice(),
    combos:[['Biology','Chemistry','Physics'],['Agricultural Science','Biology','Chemistry'],
      ['Chemistry','Combined Mathematics','Physics']]});
  if(!allS)details.push({code:'min_pass',grades:gradesLabel(subs)});
  if(!details.length)details.push({code:'special'});
  return details;
}
/* O/L details parsed only where the handbook text states a plain minimum
   for English/Mathematics (alternatives with "or" are left as a check note). */
function olDetails(course,profile){
  const req=course&&course.ol_requirements;
  if(!req)return [];
  const found={};
  const add=(subj,grade)=>{if(!found[subj]||gradeRank(grade)>gradeRank(found[subj]))found[subj]=grade;};
  let m;
  const re1=/(?:at least|minimum|credit pass \(|ordinary pass \()?([ABCS])\)?\s+(?:grades?\s+)?(?:in|for)\s+(English|Mathematics)/gi;
  while((m=re1.exec(req))!==null){
    /* skip a Mathematics minimum that has an A/L alternative after it */
    const after=req.slice(m.index,m.index+140);
    if(m[2]==='Mathematics'&&/or at least [ABCS] in Mathematics at/i.test(after))continue;
    /* an A/L alternative ("S in Mathematics at A/L") is not an O/L minimum */
    if(new RegExp('in '+m[2]+'(?: Language)?\\s+at\\s+(?:G\\.C\\.E\\.\\s*)?\\(?(?:A/L|Advanced)','i').test(after))continue;
    add(m[2],m[1].toUpperCase());
  }
  const re2=/(?:at least|credit pass \(|ordinary pass \()?([ABCS])\)?\s+(?:grades?\s+)?(?:in|for)\s+(English|Mathematics)(?:\s+Language)?\s*(?:,|and)\s+(English|Mathematics|Science)/gi;
  while((m=re2.exec(req))!==null){
    add(m[2],m[1].toUpperCase());
    if(m[3]==='English'||m[3]==='Mathematics')add(m[3],m[1].toUpperCase());
  }
  const re3=/(?:at least|credit pass \(|ordinary pass \()([ABCS])\)?[^;]{0,80}?,\s*(English|Mathematics)\s+and\s+(?:English|Mathematics|Science)/gi;
  while((m=re3.exec(req))!==null)add(m[2],m[1].toUpperCase());
  const details=Object.keys(found).map(subj=>{
    const yours=subj==='English'?profile.olEnglish:profile.olMaths;
    if(yours&&gradeRank(yours)<gradeRank(found[subj]))
      return {code:'ol_grade',subject:subj,required:found[subj],yours:yours};
    if(!yours)return {code:'ol_unknown',subject:subj,required:found[subj]};
    return null;
  }).filter(Boolean);
  if(!Object.keys(found).length)details.push({code:'ol_check'});
  return details;
}
/* Returns {state:'eligible'|'check'|'no', reason:..., details:[{code,...}]} */
function evaluateCourse(course,profile){
  const subs=profile.subjects.filter(s=>s.subject&&s.grade);
  /* 022 Management Studies (TV): any subject combination (handbook),
     Commerce/Any cutoff pools — not gated to Commerce stream. */
  if(course.code==='022'){
    const ok=subs.length===3&&subs.every(s=>gradeRank(s.grade)>=1);
    return ok?{state:'eligible',reason:null,details:[]}
      :{state:'no',reason:'pattern',details:[{code:'min_pass',grades:gradesLabel(subs)}]};
  }
  if(SPECIAL_CODES.indexOf(course.code)>=0){
    return specialRule(course,profile)
      ?{state:'check',reason:null,details:[{code:'check_condition'}]}
      :{state:'no',reason:'special',details:specialDetails(course,profile,subs)};
  }
  const details=[];
  let reason=null;
  if(course.stream_group&&course.stream_group!=='multi'&&profile.stream!==course.stream_group){
    reason='stream';
    details.push({code:'stream',required:[course.stream_group],yours:profile.stream});
  }
  if(!structuredOk(course,subs)){
    if(!reason)reason='subject';
    const sd=structuredDetails(course,subs);
    if(sd.length)details.push.apply(details,sd);
    else details.push({code:'subject_combo'});
  }
  if(!patternOk(course.grade_pattern,subs)){
    if(!reason)reason='pattern';
    if(course.grade_pattern&&course.grade_pattern!=='3S')
      details.push({code:'pattern',pattern:course.grade_pattern,grades:gradesLabel(subs)});
    else details.push({code:'min_pass',grades:gradesLabel(subs)});
  }
  if(reason)return {state:'no',reason:reason,details:details};
  if(course.rule_type==='exact'||course.rule_type==='aptitude')
    return {state:'eligible',reason:null,details:[]};
  return {state:'check',reason:null,details:[{code:'check_condition'}]};
}
/* ----- v1.2 pure helpers ----- */
function normaliseUniCode(raw){return String(raw==null?'':raw).trim().toUpperCase().replace(/\s+/g,'');}
function compareToggle(list,code){
  const cur=(list||[]).slice();
  const i=cur.indexOf(code);
  if(i>=0){cur.splice(i,1);return {list:cur,action:'removed',ok:true};}
  if(cur.length>=3)return {list:cur,action:'max',ok:false};
  cur.push(code);return {list:cur,action:'added',ok:true};
}
/* results: computed results array, or null when the profile is incomplete.
   offerings: DATA.offerings (objects with unicode) or plain code strings. */
function directAddDecision(code,prefs,results,offerings){
  const c=normaliseUniCode(code);
  if(!c)return {status:'empty',code:c};
  const exists=(offerings||[]).some(o=>(typeof o==='string'?o:o.unicode)===c);
  if(!exists)return {status:'not_found',code:c};
  if((prefs||[]).indexOf(c)>=0)return {status:'duplicate',code:c};
  if((prefs||[]).length>=125)return {status:'max',code:c};
  if(!results)return {status:'need_profile',code:c};
  const result=results.find(r=>r.offering&&r.offering.unicode===c);
  if(!result)return {status:'need_profile',code:c};
  if(result.ev&&result.ev.state!=='eligible')return {status:'warn',code:c,result:result};
  return {status:'add',code:c,result:result};
}
function colomboDateParts(ms){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Colombo',
    year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(ms));
  const get=k=>Number(parts.find(p=>p.type===k).value);
  return {y:get('year'),m:get('month'),d:get('day')};
}
/* Whole days from today (Asia/Colombo) until the deadline date.
   Negative = deadline date has passed. null = no/invalid deadline. */
function daysLeftColombo(deadlineStr,nowMs){
  if(!deadlineStr)return null;
  const str=String(deadlineStr).trim();
  let dl;
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if(m)dl={y:Number(m[1]),m:Number(m[2]),d:Number(m[3])};
  else{
    const ms=Date.parse(str);
    if(isNaN(ms))return null;
    dl=colomboDateParts(ms);
  }
  const today=colomboDateParts(nowMs==null?Date.now():nowMs);
  return Math.round((Date.UTC(dl.y,dl.m-1,dl.d)-Date.UTC(today.y,today.m-1,today.d))/86400000);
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
/* Eligible summary saved to the backend.
   results: [{offering:{unicode},chance,ev:{state},cutoff}] */
function summarizeResults(results){
  const elig=(results||[]).filter(r=>r.ev&&r.ev.state!=='no');
  const counts={safe:0,borderline:0,dream:0,nqc:0,eligible:elig.length};
  elig.forEach(r=>{if(counts[r.chance]!=null)counts[r.chance]++;});
  const eligibleUniCodes=elig.map(r=>r.offering.unicode);
  return {counts:counts,eligibleUniCodes:eligibleUniCodes};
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
/* ----- v1.4 pure helpers: 5-year trend ----- */
/* trend.json key: plain Uni-Code, or Uni-Code#poolIndex for split pools.
   Rows were matched by Uni-Code + exact 2025/2026 cutoff array. */
function trendKeyFor(offering,pool){
  const pools=(offering&&offering.cutoff_pools)||[];
  if(pools.length<=1)return offering?offering.unicode:'';
  return offering.unicode+'#'+pools.indexOf(pool);
}
/* Returns [{year,value,page,offered}] for one district, or null when the
   trend data / this pool is unavailable. value: number | 'NQC' | null
   (null + offered:false = course not in that year's table).
   2025/2026 page falls back to the guide pool cutoff_source_page. */
function trendSeries(trend,offering,pool,districtIndex){
  if(!trend||!trend.pools||!Array.isArray(trend.years)||!offering||districtIndex==null||districtIndex<0)return null;
  const rows=trend.pools[trendKeyFor(offering,pool)];
  if(!rows)return null;
  return trend.years.map((year,i)=>{
    const r=rows[i];
    if(!r)return {year:year,value:null,page:null,offered:false};
    let page=(r.p==null?null:r.p);
    if(page==null&&i===trend.years.length-1&&pool)page=pool.cutoff_source_page;
    return {year:year,value:r.v[districtIndex],page:page,offered:true};
  });
}
if(typeof module!=='undefined'&&module.exports){
  module.exports={normaliseWhatsApp,evaluateCourse,poolFor,chanceFor,structuredOk,patternOk,specialRule,I18N,summarizeResults,mergeRestored,normaliseUniCode,compareToggle,directAddDecision,daysLeftColombo,olDetails,structuredDetails,specialDetails,trendKeyFor,trendSeries};
}

/* ---------- browser app ---------- */
if(typeof document!=='undefined'){
let DATA=null,TRANS=null,TREND=null,CONFIG={googleSheetsWebAppUrl:'',announcement:''};
let lang='en',screen='check',entered=false,whatsapp=null,announcement='';
let profile={name:'',indexNo:'',stream:'',district:'',z:'',cgp:'',olEnglish:'',olMaths:'',
  subjects:[{subject:'',grade:''},{subject:'',grade:''},{subject:'',grade:''}]};
let prefs=[],results=[],formError='',notice='';
let filter={q:'',chance:'all',uni:'',sort:'best',showIneligible:false,shown:30};
let expanded=new Set();
let compareList=[],compareOpen=false,compareMsg='';
let directInput='',directMsg='',directMsgOk=false,directPending='';
let publicSettings={deadline:null,aptitudeDates:{}};
let guidanceNote='',guidanceStatus='',guidanceSending=false;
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
  try{const g=JSON.parse(store('ugc-guide-guidance')||'null');if(g&&g.note)guidanceNote=g.note;}catch(e){}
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
function applyPublicSettings(r){
  if(!r||!r.ok)return false;
  publicSettings={
    deadline:(r.deadline&&r.deadline.date)?{date:String(r.deadline.date),label:String(r.deadline.label||'')}:null,
    aptitudeDates:(r.aptitudeDates&&typeof r.aptitudeDates==='object')?r.aptitudeDates:{}};
  store('ugc-guide-public-settings',JSON.stringify(publicSettings));
  if(typeof r.announcement==='string')setAnnouncement(r.announcement,r.announcementExpiry||'');
  else if(entered)render();else renderGate();
  return true;
}
function loadAnnouncement(){
  try{const c=JSON.parse(store('ugc-guide-announcement')||'null');
    if(c&&c.text&&!(c.expiry&&Date.now()>Date.parse(c.expiry)))announcement=c.text;}catch(e){}
  if(!announcement&&CONFIG.announcement)announcement=CONFIG.announcement;
  /* config fallback (empty unless the owner fills config.json) */
  if(CONFIG.deadline&&CONFIG.deadline.date)
    publicSettings.deadline={date:String(CONFIG.deadline.date),label:String(CONFIG.deadline.label||'')};
  if(CONFIG.aptitudeDates&&typeof CONFIG.aptitudeDates==='object')
    publicSettings.aptitudeDates=CONFIG.aptitudeDates;
  try{const c=JSON.parse(store('ugc-guide-public-settings')||'null');
    if(c&&typeof c==='object'&&!publicSettings.deadline&&!Object.keys(publicSettings.aptitudeDates).length)
      publicSettings={deadline:c.deadline||null,aptitudeDates:c.aptitudeDates||{}};}catch(e){}
  if(backendUrl()){
    fetch(backendUrl()+'?action=ping').catch(()=>{});
    fetch(backendUrl()+'?action=publicSettings').then(r=>r.json())
      .then(r=>{if(!applyPublicSettings(r))throw new Error('no publicSettings');})
      .catch(()=>backendPost({action:'getPublicSettings'})
        .then(r=>{if(!applyPublicSettings(r))throw new Error('no publicSettings');})
        .catch(()=>{
          fetch(backendUrl()+'?action=announcement').then(r=>r.json())
            .then(r=>{if(r&&r.ok&&typeof r.announcement==='string')setAnnouncement(r.announcement,r.announcementExpiry||'');})
            .catch(()=>{});
        }));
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
  deadlineBannerHtml()+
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
  flushGuidancePending();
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
function fillTpl(str,map){
  return String(str).replace(/\{(\w+)\}/g,(m,k)=>map[k]==null?m:String(map[k]));
}
function reasonText(d){
  const L=t();
  const subs=list=>(list||[]).map(subjectName).join(', ');
  switch(d.code){
    case 'stream':return fillTpl(L.reasonStreamExact,{
      required:(d.required||[]).map(x=>L.streams[x]||x).join(' / '),
      yours:L.streams[d.yours]||d.yours||''});
    case 'missing_subject':return fillTpl(L.reasonMissingSubject,{subject:subjectName(d.subject),grade:d.minGrade});
    case 'grade_low':return fillTpl(L.reasonGradeLow,{subject:subjectName(d.subject),required:d.required,yours:d.yours});
    case 'any_of':return fillTpl(L.reasonAnyOf,{count:d.count,grade:d.minGrade,subjects:subs(d.subjects),have:d.have});
    case 'pattern':return fillTpl(L.reasonPatternExact,{pattern:d.pattern,
      grades:profile.subjects.filter(x=>x.subject).map(x=>subjectName(x.subject)+' '+x.grade).join(', ')});
    case 'min_pass':return fillTpl(L.reasonMinPass,{
      grades:profile.subjects.filter(x=>x.subject).map(x=>subjectName(x.subject)+' '+x.grade).join(', ')});
    case 'subject_combo':return L.reasonSubjectCombo;
    case 'special_combo':return fillTpl(L.reasonSpecialCombo,{
      combos:(d.combos||[]).map(c=>c.map(subjectName).join(' + ')).join('  |  '),
      yours:subs(d.yours)});
    case 'special_basket':return L.reasonSpecialBasket;
    case 'special_107':return fillTpl(L.reasonSpecial107,{
      science:subs(['Chemistry','Biology','Physics','Combined Mathematics','Agricultural Science']),
      commerce:subs(['Business Studies','Economics','Accounting'])});
    case 'special_064':return fillTpl(L.reasonSpecial064,{
      bio:subjectName('Biology'),chem:subjectName('Chemistry'),phys:subjectName('Physics'),
      maths:subjectName('Combined Mathematics')+' / '+subjectName('Higher Mathematics'),
      subjects:subs(d.subjects)});
    case 'check_condition':return L.reasonCheckGeneric;
    case 'ol_grade':return fillTpl(L.reasonOlGrade,{
      subject:d.subject==='English'?L.olEnglishName:L.olMathsName,required:d.required,yours:d.yours});
    case 'ol_unknown':return fillTpl(L.reasonOlUnknown,{
      subject:d.subject==='English'?L.olEnglishName:L.olMathsName,required:d.required});
    case 'ol_check':return L.reasonOlCheck;
    default:return L.reasonSpecial;
  }
}
/* Exact reasons / condition notes for a result, incl. O/L notes.
   For eligible courses only O/L notes that need action are returned. */
function reasonTexts(r){
  const details=(r.ev.details||[]).slice();
  olDetails(r.course,profile).forEach(d=>{
    if(r.ev.state==='eligible'&&d.code==='ol_check')return;
    details.push(d);
  });
  return details.map(reasonText);
}
function deadlineBannerHtml(){
  const dl=publicSettings.deadline;
  if(!dl||!dl.date)return '';
  const days=daysLeftColombo(dl.date,Date.now());
  if(days==null)return '';
  const when=days<0?t().deadlineExpired:days===0?t().deadlineToday:
    days===1?t().deadlineOneDay:fillTpl(t().deadlineDays,{days:days});
  return '<div class="deadline-banner'+(days<0?' expired':'')+'" role="status"><b>'+
    esc(dl.label||t().deadlineTitle)+'</b> · '+esc(fillTpl(t().deadlineOn,{date:dl.date}))+
    ' · <b>'+esc(when)+'</b></div>';
}
function directAddHtml(where){
  let h='<div class="direct-add"><h3>'+esc(t().directTitle)+'</h3>'+
  '<label for="direct-'+where+'">'+esc(t().directLabel)+'</label>'+
  '<div class="direct-row"><input id="direct-'+where+'" data-direct="'+where+'" value="'+esc(directInput)+
  '" placeholder="'+esc(t().directPlaceholder)+'" autocomplete="off" autocapitalize="characters">'+
  '<button type="button" class="btn" data-action="direct-add" data-where="'+where+'">'+esc(t().directAdd)+'</button></div>';
  if(directMsg)h+='<div class="'+(directMsgOk?'okbox':'warnbox')+'">'+esc(directMsg)+'</div>';
  if(directPending){
    const r=resultFor(directPending);
    if(r){
      const head=fillTpl(r.ev.state==='no'?t().directWarnNotEligible:t().directWarnCheck,
        {code:directPending,course:courseName(r.course.code)});
      const reasons=reasonTexts(r);
      h+='<div class="warnbox"><b>'+esc(head)+'</b>'+
        (reasons.length?'<ul class="reason-list">'+reasons.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+
        '<div class="btnrow"><button type="button" class="btn" data-action="direct-add-anyway">'+esc(t().directAddAnyway)+'</button>'+
        '<button type="button" class="btn ghost" data-action="direct-cancel">'+esc(t().directCancel)+'</button></div></div>';
    }
  }
  return h+'</div>';
}
function doDirectAdd(){
  const usable=validateProfile()?'':(results.length?results:computeResults());
  const d=directAddDecision(directInput,prefs,usable||null,DATA.offerings);
  directPending='';directMsgOk=false;
  if(d.status==='empty')directMsg=t().directEmpty;
  else if(d.status==='not_found')directMsg=fillTpl(t().directNotFound,{code:d.code});
  else if(d.status==='duplicate')directMsg=fillTpl(t().directDuplicate,{code:d.code});
  else if(d.status==='max')directMsg=t().maxReached;
  else if(d.status==='need_profile')directMsg=t().directNeedProfile;
  else if(d.status==='warn'){directPending=d.code;directMsg='';}
  else if(d.status==='add'){
    prefs.push(d.code);touchedFields.add('preferences');queueSave();
    directInput='';directMsgOk=true;directMsg=fillTpl(t().directAdded,{code:d.code});
  }
  render();
}
function guidanceHtml(where){
  return '<div class="guidance-block"><h3>'+esc(t().guidanceTitle)+'</h3><p>'+esc(t().guidanceIntro)+'</p>'+
  '<label for="guidance-'+where+'">'+esc(t().guidanceNoteLabel)+'</label>'+
  '<textarea id="guidance-'+where+'" data-guidance="'+where+'" placeholder="'+esc(t().guidancePlaceholder)+'">'+esc(guidanceNote)+'</textarea>'+
  (guidanceStatus?'<div class="okbox">'+esc(guidanceStatus)+'</div>':'')+
  '<div class="btnrow"><button type="button" class="btn" data-action="guidance-send"'+(guidanceSending?' disabled':'')+'>'+
  (guidanceSending?'<span class="spinner"></span>'+esc(t().guidanceSending):esc(t().guidanceSend))+'</button></div></div>';
}
function saveGuidanceLocal(pending){
  store('ugc-guide-guidance',JSON.stringify({note:guidanceNote,pending:!!pending,whatsapp:whatsapp}));
}
function sendGuidance(){
  if(guidanceSending)return;
  saveGuidanceLocal(true);
  if(!backendUrl()||!whatsapp){guidanceStatus=t().guidanceSavedDevice;render();return;}
  guidanceSending=true;guidanceStatus='';render();
  backendPost({action:'requestGuidance',whatsapp:whatsapp,note:guidanceNote,language:lang})
    .then(r=>{
      guidanceSending=false;
      if(r&&r.ok){saveGuidanceLocal(false);guidanceStatus=t().guidanceSent;}
      else guidanceStatus=t().guidanceSavedDevice;
      render();
    })
    .catch(()=>{guidanceSending=false;guidanceStatus=t().guidanceSavedDevice;render();});
}
function flushGuidancePending(){
  try{
    const g=JSON.parse(store('ugc-guide-guidance')||'null');
    if(!g||!g.pending||!backendUrl()||!whatsapp)return;
    backendPost({action:'requestGuidance',whatsapp:whatsapp,note:g.note||'',language:lang})
      .then(r=>{if(r&&r.ok)saveGuidanceLocal(false);}).catch(()=>{});
  }catch(e){}
}
function aptitudeChecklistHtml(inGuide){
  const byCourse={};
  prefs.forEach(u=>{
    const o=DATA.offerings.find(x=>x.unicode===u);if(!o)return;
    const c=courseByCode(o.course_code);if(!c)return;
    const apt=c.aptitude_test||(o.cutoff_pools||[]).some(p=>p.aptitude);
    if(!apt)return;
    if(!byCourse[c.code])byCourse[c.code]={course:c,unicodes:[]};
    byCourse[c.code].unicodes.push(u);
  });
  const items=Object.keys(byCourse).sort().map(k=>byCourse[k]);
  let h='<div class="apt-check"><h3>'+esc(t().aptCheckTitle)+'</h3>';
  if(!items.length)h+='<p>'+esc(inGuide?t().aptGuideGeneral:t().aptNoneList)+'</p>';
  else h+=items.map(it=>{
    const info=publicSettings.aptitudeDates[it.course.code]||
      it.unicodes.map(u=>publicSettings.aptitudeDates[u]).find(Boolean)||{};
    return '<div class="apt-item"><b>'+esc(courseName(it.course.code))+'</b>'+
      '<div class="small">'+esc(t().aptUniCodes)+': '+esc(it.unicodes.join(', '))+'</div>'+
      '<div>'+esc(t().aptDate)+': <b>'+esc(info.date?String(info.date):t().aptDateTba)+'</b></div>'+
      (info.note?'<div class="small">'+esc(t().aptNote)+': '+esc(String(info.note))+'</div>':'')+'</div>';
  }).join('');
  h+=sectionRef('aptitude_requirements','');
  return h+'</div>';
}
function compareBarHtml(){
  if(!compareList.length&&!compareMsg)return '';
  return '<div class="compare-bar" role="status"><span>'+
    esc(compareMsg||fillTpl(t().compareBarText,{count:compareList.length}))+'</span>'+
    (compareList.length?'<button type="button" class="btn" data-action="compare-view">'+esc(t().compareView)+'</button>'+
    '<button type="button" class="btn ghost" data-action="compare-clear">'+esc(t().compareClear)+'</button>':'')+
    '</div>';
}
function compareHtml(){
  if(!compareOpen)return '';
  let inner='<h2>'+esc(t().compareTitle)+'</h2>';
  if(validateProfile()){
    inner+='<p>'+esc(t().directNeedProfile)+'</p>';
  }else if(!compareList.length){
    inner+='<p>'+esc(t().compareEmpty)+'</p>';
  }else{
    if(!results.length)computeResults();
    const rs=compareList.map(u=>results.find(r=>r.offering.unicode===u)).filter(Boolean);
    const cell=r=>({
      unicode:'<b>'+esc(r.offering.unicode)+'</b>',
      course:esc(courseName(r.course.code)),
      university:esc(uniName(r.offering.university_en)),
      intake:r.course.intake==null?'—':esc(r.course.intake),
      cutoff:r.cutoff==='NQC'?'NQC':Number(r.cutoff).toFixed(4),
      difference:typeof r.cutoff==='number'?((r.z-r.cutoff>=0?'+':'')+(r.z-r.cutoff).toFixed(4)):'—',
      chance:chanceBadge(r),
      status:stateBadge(r),
      aptitude:(r.course.aptitude_test||(r.pool&&r.pool.aptitude))?esc(t().aptitudeYes):esc(t().aptitudeNo),
      req:esc(r.course.requirement_summary_en||'—'),
      refs:esc(refLine(r.offering,r.pool))});
    const rows=[['unicode',t().directLabel],['course',t().course],['university',t().university],
      ['intake',t().intake],['cutoff',t().cutoff],['difference',t().difference],['chance',t().chance],
      ['status',t().status],['aptitude',t().aptBadge],['req',t().reqSummary],['refs',t().handbook]];
    inner+='<div class="tablewrap"><table class="compare-table"><thead><tr><th></th>'+
      rs.map(r=>'<th>'+esc(r.offering.unicode)+
        ' <button type="button" class="iconbtn" data-action="compare-remove" data-unicode="'+esc(r.offering.unicode)+
        '" aria-label="'+esc(t().remove)+'">✕</button></th>').join('')+'</tr></thead><tbody>'+
      rows.map(row=>'<tr><th scope="row">'+esc(row[1])+'</th>'+
        rs.map(r=>'<td>'+cell(r)[row[0]]+'</td>').join('')+'</tr>').join('')+
      '</tbody></table></div>';
  }
  inner+='<div class="btnrow">'+
    (compareList.length?'<button type="button" class="btn danger" data-action="compare-clear">'+esc(t().compareClear)+'</button>':'')+
    '<button type="button" class="btn" data-action="compare-close">'+esc(t().compareClose)+'</button></div>';
  return '<div class="modal-bg" data-action="compare-bg"><div class="modal compare-modal" role="dialog" aria-label="'+
    esc(t().compareTitle)+'">'+inner+'</div></div>';
}
/* 5-year minimum Z-score for the student's district (course details).
   NQC / not-offered years are gaps in the graph, never zero. */
function trendHtml(r){
  const di=DATA.districts.indexOf(profile.district);
  const series=trendSeries(TREND,r.offering,r.pool,di);
  let h='<div class="trend-box"><h4>'+esc(t().trendTitle)+'</h4>';
  if(!series)return h+'<p class="small">'+esc(t().trendUnavailable)+'</p></div>';
  h+='<p class="small">'+esc(fillTpl(t().trendDistrict,{district:districtName(profile.district)}))+'</p>';
  /* graph */
  const W=340,H=160,padL=36,padR=12,padT=20,padB=28;
  const nums=series.filter(x=>typeof x.value==='number').map(x=>x.value);
  const z=parseFloat(profile.z);
  const scaleVals=nums.slice();if(!isNaN(z))scaleVals.push(z);
  let lo=scaleVals.length?Math.min.apply(null,scaleVals):0;
  let hi=scaleVals.length?Math.max.apply(null,scaleVals):1;
  if(hi-lo<0.1){hi+=0.05;lo-=0.05;}
  const pad=(hi-lo)*0.12;hi+=pad;lo-=pad;
  const X=i=>padL+(W-padL-padR)*(series.length<=1?0.5:i/(series.length-1));
  const Y=v=>padT+(H-padT-padB)*(1-(v-lo)/(hi-lo));
  const f=n=>Math.round(n*10)/10;
  let svg='<svg class="trend-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(t().trendTitle)+'">';
  /* y gridlines: min / mid / max labels */
  [lo,(lo+hi)/2,hi].forEach(v=>{
    svg+='<line x1="'+padL+'" y1="'+f(Y(v))+'" x2="'+(W-padR)+'" y2="'+f(Y(v))+'" class="trend-grid"/>'+
      '<text x="'+(padL-4)+'" y="'+f(Y(v)+3)+'" class="trend-axis" text-anchor="end">'+v.toFixed(2)+'</text>';
  });
  /* student Z-score dashed line */
  if(!isNaN(z)){
    svg+='<line x1="'+padL+'" y1="'+f(Y(z))+'" x2="'+(W-padR)+'" y2="'+f(Y(z))+'" class="trend-zline"/>'+
      '<text x="'+(W-padR)+'" y="'+f(Y(z)-4)+'" class="trend-zlabel" text-anchor="end">'+
      esc(t().trendYourZ)+' '+z.toFixed(4)+'</text>';
  }
  /* line segments only between consecutive numeric years */
  for(let i=0;i<series.length-1;i++){
    const a=series[i],b=series[i+1];
    if(typeof a.value==='number'&&typeof b.value==='number')
      svg+='<line x1="'+f(X(i))+'" y1="'+f(Y(a.value))+'" x2="'+f(X(i+1))+'" y2="'+f(Y(b.value))+'" class="trend-line"/>';
  }
  series.forEach((x,i)=>{
    const short=String(x.year).replace(/^20(\d\d)\/20(\d\d)$/,'$1/$2');
    svg+='<text x="'+f(X(i))+'" y="'+(H-8)+'" class="trend-axis" text-anchor="middle">'+esc(short)+'</text>';
    if(typeof x.value==='number'){
      svg+='<circle cx="'+f(X(i))+'" cy="'+f(Y(x.value))+'" r="4" class="trend-dot"/>'+
        '<text x="'+f(X(i))+'" y="'+f(Y(x.value)-8)+'" class="trend-val" text-anchor="middle">'+x.value.toFixed(4)+'</text>';
    }else{
      svg+='<text x="'+f(X(i))+'" y="'+(H-padB-4)+'" class="trend-nqc" text-anchor="middle">'+
        esc(x.offered?'NQC':'—')+'</text>';
    }
  });
  h+=svg+'</svg>';
  /* table */
  h+='<div class="tablewrap"><table class="trend-table"><thead><tr><th>'+esc(t().trendYear)+'</th><th>'+
    esc(t().trendCutoff)+'</th><th>'+esc(t().trendChange)+'</th><th>'+esc(t().trendSourcePage)+'</th></tr></thead><tbody>'+
    series.map((x,i)=>{
      let change='—';
      const prev=i>0?series[i-1]:null;
      if(typeof x.value==='number'&&prev&&typeof prev.value==='number'){
        const d=x.value-prev.value;
        change=(d>0?'+':'')+d.toFixed(4);
      }
      const val=!x.offered?esc(t().trendNotOffered):(x.value==='NQC'?'NQC':Number(x.value).toFixed(4));
      return '<tr><td>'+esc(x.year)+'</td><td><b>'+val+'</b></td><td>'+esc(change)+'</td><td>'+
        (x.page==null?'—':esc(t().page)+esc(x.page))+'</td></tr>';
    }).join('')+'</tbody></table></div>';
  h+='<p class="small">'+esc(t().trendNote)+'</p></div>';
  return h;
}
function courseCard(r){
  const o=r.offering,c=r.course;
  const inList=prefs.indexOf(o.unicode)>=0;
  const inCompare=compareList.indexOf(o.unicode)>=0;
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
  h+='<div class="refline">'+esc(refLine(o,r.pool))+'</div>'+olWarning(r);
  if(apt){
    const pages=DATA.meta.section_pages[lang];
    h+='<div class="refline">'+esc(t().aptBadge)+' · '+esc(t().handbook)+' ('+esc(bookName())+') · '+esc(t().page)+esc(pages.aptitude_requirements)+'</div>';
  }
  const whyOpen=expanded.has('why:'+o.unicode);
  h+='<div class="btnrow">';
  if(r.ev.state!=='no')h+='<button type="button" class="btn'+(inList?' ghost':'')+'" data-action="toggle-pref" data-unicode="'+esc(o.unicode)+'">'+esc(inList?t().added:t().add)+'</button>';
  h+='<button type="button" class="btn'+(inCompare?' compare-on':' ghost')+'" data-action="compare-toggle" data-unicode="'+esc(o.unicode)+'" aria-pressed="'+(inCompare?'true':'false')+'">'+esc(inCompare?t().compareOn:t().compare)+'</button>';
  if(r.ev.state==='no'||r.ev.state==='check')
    h+='<button type="button" class="btn ghost" data-action="why" data-unicode="'+esc(o.unicode)+'" aria-expanded="'+(whyOpen?'true':'false')+'">'+
      esc(whyOpen?t().hideWhy:(r.ev.state==='no'?t().whyNot:t().whyCheck))+'</button>';
  h+='<button type="button" class="btn ghost" data-action="details" data-unicode="'+esc(o.unicode)+'">'+esc(expanded.has(o.unicode)?t().hideDetails:t().details)+'</button></div>';
  if(whyOpen&&(r.ev.state==='no'||r.ev.state==='check')){
    const reasons=reasonTexts(r);
    h+='<div class="why-box"><b>'+esc(r.ev.state==='no'?t().whyNot:t().whyCheck)+'</b>'+
      '<ul class="reason-list">'+reasons.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
      (c.requirement_summary_en?'<p><b>'+esc(t().reqSummary)+':</b> '+esc(c.requirement_summary_en)+'</p>':'')+
      (c.ol_requirements?'<p><b>'+esc(t().olReq)+':</b> '+esc(c.ol_requirements)+'</p>':'')+
      '<div class="refline">'+esc(refLine(o,r.pool))+'</div></div>';
  }
  if(expanded.has(o.unicode)){
    h+='<div class="detail"><p><b>'+esc(t().section)+':</b> '+esc(c.section||'')+'</p>';
    if(c.requirement_summary_en)h+='<p><b>'+esc(t().reqSummary)+':</b> '+esc(c.requirement_summary_en)+'</p>';
    if(c.ol_requirements)h+='<p><b>'+esc(t().olReq)+':</b> '+esc(c.ol_requirements)+'</p>';
    if(c.other)h+='<p><b>'+esc(t().otherCond)+':</b> '+esc(c.other)+'</p>';
    h+='<div class="refline">'+esc(refLine(o,r.pool))+'</div>'+trendHtml(r)+'</div>';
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
  '<div class="stat"><b>'+counts.apt+'</b>'+esc(t().aptitudeCount)+'</div></div>';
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
  h+=directAddHtml('list');
  if(!prefs.length){
    h+='<p>'+esc(t().listEmpty)+'</p>'+aptitudeChecklistHtml(false)+guidanceHtml('list')+'</section>';
    return h;
  }
  const rs=prefs.map(resultFor).filter(Boolean);
  if(!rs.some(r=>r.chance==='safe'))h+='<div class="warnbox">'+esc(t().warnNoSafe)+'</div>';
  if(rs.length&&rs.every(r=>r.chance==='dream'))h+='<div class="warnbox">'+esc(t().warnOnlyHighTarget)+'</div>';
  if(rs.some(r=>r.course.aptitude_test||(r.pool&&r.pool.aptitude)))h+='<div class="warnbox">'+esc(t().warnAptitude)+sectionRef('aptitude_requirements','')+'</div>';
  h+=prefs.map((u,i)=>{
    const r=resultFor(u);if(!r)return '';
    return '<div class="prefitem"><span class="prefnum">'+(i+1)+'</span><div class="prefmain">'+
    '<b>'+esc(u)+' — '+esc(courseName(r.course.code))+'</b><div class="uni">'+esc(uniName(r.offering.university_en))+'</div>'+
    chanceBadge(r)+' <span class="small">'+esc(t().cutoff)+': '+(r.cutoff==='NQC'?'NQC':Number(r.cutoff).toFixed(4))+'</span>'+
    '<div class="refline">'+esc(refLine(r.offering,r.pool))+'</div>'+
    '<button type="button" class="btn ghost" data-action="details" data-unicode="list:'+esc(u)+'">'+
    esc(expanded.has('list:'+u)?t().hideDetails:t().details)+'</button>'+
    (expanded.has('list:'+u)?trendHtml(r):'')+'</div>'+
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
  '<button type="button" class="btn danger" data-action="clear-prefs">'+esc(t().clearAll)+'</button></div>'+
  aptitudeChecklistHtml(false)+guidanceHtml('list')+
  sectionRef('unicode_system','§3.1')+'</section>';
  return h;
}
function guideHtml(){
  const cards=[
    ['g1','minimum_requirements','§1.2'],['g2','admission_policy','§1.1'],['g3','cutoff_marks','§1.4'],
    ['g12','cutoff_marks','§1.4'],['g4','unicode_system','§3.1'],['g5','assignment_basis','§3.2'],['g6','aptitude_requirements',''],
    ['g7','previous_year_cutoffs','§9'],['g8','district_determination','§1.5'],['g9','prerequisites','§2.2'],
    ['g10','change_preference','§3.3'],['g11','application_procedure','§4.1']];
  let h='<section class="card"><h2>'+esc(t().guideTitle)+'</h2>';
  cards.forEach(c=>{
    h+='<h3>'+esc(t()[c[0]+'t'])+'</h3><p>'+esc(t()[c[0]])+'</p>'+sectionRef(c[1],c[2]);
  });
  h+=aptitudeChecklistHtml(true);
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
    deadlineBannerHtml()+
    (announcement?'<div class="announce">'+esc(announcement)+'</div>':'')+body+
    '<footer>'+esc(t().disclaimer)+'<br>'+esc(t().developedBy)+'</footer></main>'+navHtml()+
    compareBarHtml()+compareHtml();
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
/* ----- events (delegated only) ----- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');if(!el)return;
  const action=el.dataset.action;notice='';
  if(action==='lang'){lang=el.dataset.lang;touchedFields.add('language');persistLocal();queueSave();render();}
  else if(action==='continue'){enterWith(whatsapp);}
  else if(action==='another'){renderGate(true);}
  else if(action==='enter'){const inp=document.getElementById('gate-wa');enterWith(inp?inp.value:'');}
  else if(action==='nav'){screen=el.dataset.screen;if(screen==='courses'&&!validateProfile())computeResults();render();window.scrollTo(0,0);}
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
  else if(action==='compare-toggle'){
    const out=compareToggle(compareList,el.dataset.unicode);
    compareList=out.list;
    compareMsg=out.ok?'':t().compareMax;
    render();
  }
  else if(action==='compare-view'){compareOpen=true;compareMsg='';render();}
  else if(action==='compare-close'){compareOpen=false;render();}
  else if(action==='compare-bg'){if(e.target===el){compareOpen=false;render();}}
  else if(action==='compare-clear'){compareList=[];compareMsg='';compareOpen=false;render();}
  else if(action==='compare-remove'){
    compareList=compareList.filter(u=>u!==el.dataset.unicode);compareMsg='';render();
  }
  else if(action==='why'){
    const k='why:'+el.dataset.unicode;
    if(expanded.has(k))expanded.delete(k);else expanded.add(k);
    render();
  }
  else if(action==='direct-add'){doDirectAdd();}
  else if(action==='direct-add-anyway'){
    const code=directPending;directPending='';
    if(code&&prefs.indexOf(code)<0&&prefs.length<125){
      prefs.push(code);touchedFields.add('preferences');queueSave();
      directInput='';directMsgOk=true;directMsg=fillTpl(t().directAdded,{code:code});
    }else if(prefs.length>=125){directMsgOk=false;directMsg=t().maxReached;}
    render();
  }
  else if(action==='direct-cancel'){directPending='';directMsg='';render();}
  else if(action==='guidance-send'){sendGuidance();}
  else if(action==='download-pdf'){downloadPdf();}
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
  if(el.dataset&&el.dataset.direct!==undefined){directInput=el.value;return;}
  if(el.dataset&&el.dataset.guidance!==undefined){guidanceNote=el.value;
    let pending=false;try{pending=!!(JSON.parse(store('ugc-guide-guidance')||'null')||{}).pending;}catch(err){}
    saveGuidanceLocal(pending);return;}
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
document.addEventListener('keydown',e=>{
  const el=e.target;
  if(e.key==='Enter'&&el.dataset&&el.dataset.direct!==undefined){e.preventDefault();directInput=el.value;doDirectAdd();}
});
window.addEventListener('online',()=>{if(syncPending)flushSave();});
/* ----- init ----- */
restoreLocal();
document.getElementById('app').innerHTML='<div class="gate"><div class="gate-card"><p><span class="spinner dark"></span> '+esc(t().loading)+'</p></div></div>';
Promise.all([
  fetch('data/config.json').then(r=>r.json()).catch(()=>({googleSheetsWebAppUrl:'',announcement:''})),
  fetch('data/data.json').then(r=>r.json()),
  fetch('data/translations.json').then(r=>r.json()),
  /* trend is optional: missing file must not break the guide */
  fetch('data/trend.json').then(r=>r.ok?r.json():null).catch(()=>null)
]).then(([config,data,trans,trend])=>{
  CONFIG=config||CONFIG;DATA=data;TRANS=trans;TREND=trend||null;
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
