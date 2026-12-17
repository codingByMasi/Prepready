// Exam pack: KVS teacher recruitment (PRT, TGT, PGT), from the CBSE notification 01/2025 for KVS and NVS posts.
const notice = 'https://www.cbse.gov.in/cbsenew/documents/Detailed_Notification_KVS_NVS_2025_13112025.pdf';
const corrigendum3 = 'https://www.cbse.gov.in/cbsenew/documents/Corrigendum_3_10122025.pdf';
const admitNotice = 'https://www.cbse.gov.in/cbsenew/documents/Public_Notice_KVS_NVS_Admit_Card_08012026.pdf';
const tier2Notice = 'https://www.cbse.gov.in/cbsenew/documents/Public_Notice_Tier_2_11032026.pdf';
const resultsNote = 'https://www.cbse.gov.in/cbsenew/documents/KVS_NVS_Recruitment_2025_Press_Note_17082026.pdf';

export default {
  id: 'kvs',
  country: 'in',
  group: 'teaching',
  name: { en: 'KVS PRT, TGT, PGT', hi: 'KVS PRT, TGT, PGT' },
  fullName: { en: 'Kendriya Vidyalaya Sangathan teacher recruitment (PRT, TGT, PGT), Tier-1 exam by CBSE', hi: 'केन्द्रीय विद्यालय संगठन शिक्षक भर्ती (PRT, TGT, PGT), CBSE की टियर-1 परीक्षा' },
  // The Tier-1 pattern is confirmed, but Basic Computer Literacy has no practice bank, so there is no mock test.
  mock: false,
  // Reasoning, maths, general knowledge and English match the general sets of SSC GD.
  setsFrom: ['ssc-gd'],
  minutes: 120,
  marksPerQuestion: 3,
  negative: { value: 1, label: { en: '−1 mark', hi: '−1 अंक' } },
  sections: [
    { subject: 'reasoning', name: { en: 'General Reasoning', hi: 'सामान्य तर्कशक्ति' }, questions: 20 },
    { subject: 'maths', name: { en: 'Numeric Ability', hi: 'संख्यात्मक योग्यता' }, questions: 20 },
    { subject: 'computer', name: { en: 'Basic Computer Literacy', hi: 'बुनियादी कंप्यूटर साक्षरता' }, questions: 20 },
    { subject: 'awareness', name: { en: 'General Knowledge', hi: 'सामान्य ज्ञान' }, questions: 20 },
    { subject: 'english', name: { en: 'Language Competency (English)', hi: 'भाषा दक्षता (अंग्रेज़ी)' }, questions: 10 },
    { subject: 'language', name: { en: 'Language Competency (one Modern Indian Language)', hi: 'भाषा दक्षता (एक आधुनिक भारतीय भाषा)' }, questions: 10 },
  ],
  source: { name: 'CBSE, Recruitment Notification 01/2025 for KVS and NVS posts, para 11', url: notice },
  official: { name: { en: 'Kendriya Vidyalaya Sangathan, kvs.gov.in', hi: 'केन्द्रीय विद्यालय संगठन, kvs.gov.in' }, url: 'https://kvs.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Stages', hi: 'चरण' },
      value: { en: 'Tier-1 (screening), then Tier-2 (subject knowledge), then an interview. Final merit is 85% Tier-2 and 15% interview.', hi: 'टियर-1 (स्क्रीनिंग), फिर टियर-2 (विषय ज्ञान), फिर साक्षात्कार। अंतिम मेरिट में टियर-2 का 85% और साक्षात्कार का 15% भार है।' },
      ref: { en: 'Notification 01/2025, para 11(a)', hi: 'अधिसूचना 01/2025, पैरा 11(a)' },
      url: notice,
    },
    {
      label: { en: 'Tier-1', hi: 'टियर-1' },
      value: { en: '100 questions, 300 marks, 2 hours, on OMR. 3 marks for a right answer, 1 mark cut for a wrong one. It is only a screening test: about 10 candidates per vacancy go to Tier-2.', hi: '100 प्रश्न, 300 अंक, 2 घंटे, OMR पर। सही उत्तर पर 3 अंक, गलत पर 1 अंक कटता है। यह केवल स्क्रीनिंग है: हर पद के लिए लगभग 10 उम्मीदवार टियर-2 में जाते हैं।' },
      ref: { en: 'Notification 01/2025, para 11(d) to 11(n)', hi: 'अधिसूचना 01/2025, पैरा 11(d) से 11(n)' },
      url: notice,
    },
    {
      label: { en: 'Level of Tier-1', hi: 'टियर-1 का स्तर' },
      value: { en: 'Senior secondary level for PRT, graduate level for TGT, postgraduate level for PGT.', hi: 'PRT के लिए उच्चतर माध्यमिक स्तर, TGT के लिए स्नातक स्तर, PGT के लिए स्नातकोत्तर स्तर।' },
      ref: { en: 'Notification 01/2025, para 11(d)', hi: 'अधिसूचना 01/2025, पैरा 11(d)' },
      url: notice,
    },
    {
      label: { en: 'Language part', hi: 'भाषा वाला भाग' },
      value: { en: 'Part VI is in one language you choose in the form from 12: Hindi, Assamese, Bengali, Gujarati, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, Telugu and Urdu. It cannot be changed later.', hi: 'भाग VI फ़ॉर्म में चुनी गई एक भाषा में होता है, 12 में से: हिंदी, असमिया, बांग्ला, गुजराती, कन्नड़, मलयालम, मराठी, ओड़िया, पंजाबी, तमिल, तेलुगु और उर्दू। इसे बाद में बदला नहीं जा सकता।' },
      ref: { en: 'Notification 01/2025, para 11(h)', hi: 'अधिसूचना 01/2025, पैरा 11(h)' },
      url: notice,
    },
    {
      label: { en: 'Tier-2', hi: 'टियर-2' },
      value: { en: 'Subject knowledge, 2.5 hours, 100 marks: 60 objective questions of 1 mark each (0.25 cut for a wrong answer) and 10 descriptive questions for 40 marks. About 3 candidates per vacancy go to the interview (100 marks).', hi: 'विषय ज्ञान, 2.5 घंटे, 100 अंक: 1-1 अंक के 60 वस्तुनिष्ठ प्रश्न (गलत उत्तर पर 0.25 कटता है) और 40 अंक के 10 वर्णनात्मक प्रश्न। हर पद के लिए लगभग 3 उम्मीदवार साक्षात्कार (100 अंक) में जाते हैं।' },
      ref: { en: 'Notification 01/2025, para 11(q) to 11(v)', hi: 'अधिसूचना 01/2025, पैरा 11(q) से 11(v)' },
      url: notice,
    },
    {
      label: { en: 'Age limit', hi: 'आयु सीमा' },
      value: { en: 'PRT up to 30 years, TGT up to 35 years, PGT up to 40 years, with relaxations as in the notice.', hi: 'PRT 30 वर्ष तक, TGT 35 वर्ष तक, PGT 40 वर्ष तक, अधिसूचना में दी गई छूट के साथ।' },
      ref: { en: 'Notification 01/2025, para 2 and 3', hi: 'अधिसूचना 01/2025, पैरा 2 और 3' },
      url: notice,
    },
    {
      label: { en: 'Qualification', hi: 'योग्यता' },
      value: { en: 'PRT: Class XII with 50% plus D.El.Ed., B.El.Ed. or D.Ed. (Special Education), and CTET Paper I. TGT: degree with 50% plus B.Ed. (or an integrated course), and CTET Paper II. PGT: master\'s with 50% plus B.Ed. All need to be able to teach in Hindi and English.', hi: 'PRT: 50% के साथ कक्षा XII और D.El.Ed., B.El.Ed. या D.Ed. (विशेष शिक्षा), और CTET पेपर I। TGT: 50% के साथ स्नातक और B.Ed. (या एकीकृत कोर्स), और CTET पेपर II। PGT: 50% के साथ स्नातकोत्तर और B.Ed.। सभी को हिंदी और अंग्रेज़ी में पढ़ाने में दक्ष होना चाहिए।' },
      ref: { en: 'Notification 01/2025, para 2 and para 24(8); Corrigendum 1 and 2', hi: 'अधिसूचना 01/2025, पैरा 2 और पैरा 24(8); शुद्धिपत्र 1 और 2' },
      url: notice,
    },
    {
      label: { en: 'Vacancies (KVS, revised)', hi: 'रिक्तियाँ (KVS, संशोधित)' },
      value: { en: 'PRT 2,933, PRT (Music) 203 and Special Educator (PRT) 494; TGT 3,069 in 10 subjects; PGT 1,606 in 12 subjects.', hi: 'PRT 2,933, PRT (संगीत) 203 और विशेष शिक्षक (PRT) 494; 10 विषयों में TGT 3,069; 12 विषयों में PGT 1,606।' },
      ref: { en: 'Corrigendum 3 of 10.12.2025', hi: 'शुद्धिपत्र 3, दिनांक 10.12.2025' },
      url: corrigendum3,
    },
    {
      label: { en: 'Fee', hi: 'शुल्क' },
      value: { en: 'Rs 1500 exam fee plus Rs 500 processing fee. SC/ST, PwBD and Ex-Servicemen pay only the Rs 500 processing fee.', hi: '₹1500 परीक्षा शुल्क और ₹500 प्रोसेसिंग शुल्क। SC/ST, PwBD और भूतपूर्व सैनिक केवल ₹500 प्रोसेसिंग शुल्क देते हैं।' },
      ref: { en: 'Notification 01/2025, How to Apply, items 11 to 14', hi: 'अधिसूचना 01/2025, आवेदन कैसे करें, बिंदु 11 से 14' },
      url: notice,
    },
    {
      label: { en: 'Tier-1 dates (2025 recruitment)', hi: 'टियर-1 की तारीख़ें (भर्ती 2025)' },
      value: { en: '10 January 2026 for PRT and 11 January 2026 for PGT and most other teaching posts.', hi: 'PRT के लिए 10 जनवरी 2026 और PGT व अधिकतर अन्य शिक्षक पदों के लिए 11 जनवरी 2026।' },
      ref: { en: 'CBSE public notice on admit cards, 8 January 2026', hi: 'प्रवेश पत्र पर CBSE की सार्वजनिक सूचना, 8 जनवरी 2026' },
      url: admitNotice,
    },
    {
      label: { en: 'Tier-2 dates (2025 recruitment)', hi: 'टियर-2 की तारीख़ें (भर्ती 2025)' },
      value: { en: 'Tier-2 was held from 27 to 31 March 2026: PRT on the morning of 28 March, TGT on the morning of 29 March and PGT on the afternoon of 29 March.', hi: 'टियर-2 27 से 31 मार्च 2026 तक हुआ: PRT 28 मार्च की सुबह, TGT 29 मार्च की सुबह और PGT 29 मार्च की दोपहर।' },
      ref: { en: 'CBSE public notice on Tier-2 exam cities, 10 March 2026', hi: 'टियर-2 परीक्षा शहर पर CBSE की सार्वजनिक सूचना, 10 मार्च 2026' },
      url: tier2Notice,
    },
    {
      label: { en: 'Tier-2 results', hi: 'टियर-2 के परिणाम' },
      value: { en: 'CBSE began declaring Tier-2 results in phases on 17 August 2026. The first phase covered PGT and TGT (Computer Science), Finance Officer and Stenographer Grade-I. Interview call letters come in the application login once the interview schedule is fixed.', hi: 'CBSE ने 17 अगस्त 2026 से टियर-2 के परिणाम चरणों में जारी करने शुरू किए। पहले चरण में PGT और TGT (कंप्यूटर साइंस), वित्त अधिकारी और स्टेनोग्राफ़र ग्रेड-I थे। साक्षात्कार का शेड्यूल तय होने पर बुलावा पत्र आवेदन लॉगिन में आता है।' },
      ref: { en: 'CBSE press note of 17 August 2026', hi: 'CBSE की 17 अगस्त 2026 की प्रेस विज्ञप्ति' },
      url: resultsNote,
    },
  ],
  pay: [
    {
      label: { en: 'PRT', hi: 'PRT' },
      value: { en: 'Level 6 (Rs 35400 to 112400)', hi: 'लेवल 6 (₹35400 से ₹112400)' },
      ref: { en: 'Notification 01/2025, para 2', hi: 'अधिसूचना 01/2025, पैरा 2' },
      url: notice,
    },
    {
      label: { en: 'TGT', hi: 'TGT' },
      value: { en: 'Level 7 (Rs 44900 to 142400)', hi: 'लेवल 7 (₹44900 से ₹142400)' },
      ref: { en: 'Notification 01/2025, para 2', hi: 'अधिसूचना 01/2025, पैरा 2' },
      url: notice,
    },
    {
      label: { en: 'PGT', hi: 'PGT' },
      value: { en: 'Level 8 (Rs 47600 to 151100)', hi: 'लेवल 8 (₹47600 से ₹151100)' },
      ref: { en: 'Notification 01/2025, para 2', hi: 'अधिसूचना 01/2025, पैरा 2' },
      url: notice,
    },
  ],
  intro: {
    en: [
      'Kendriya Vidyalaya Sangathan (KVS) recruits primary teachers (PRT), trained graduate teachers (TGT) and post graduate teachers (PGT). For the 2025 recruitment, CBSE ran one exam for KVS and Navodaya Vidyalaya Samiti posts under Recruitment Notification 01/2025.',
      'Tier-1 has 100 questions for 300 marks in 2 hours, with 1 mark cut for each wrong answer. It only decides who goes to Tier-2, a subject knowledge paper with a written part. The final list is made from Tier-2 (85%) and the interview (15%).',
    ],
    hi: [
      'केन्द्रीय विद्यालय संगठन (KVS) प्राथमिक शिक्षक (PRT), प्रशिक्षित स्नातक शिक्षक (TGT) और स्नातकोत्तर शिक्षक (PGT) भर्ती करता है। 2025 की भर्ती में CBSE ने भर्ती अधिसूचना 01/2025 के तहत KVS और नवोदय विद्यालय समिति के पदों के लिए एक ही परीक्षा कराई।',
      'टियर-1 में 2 घंटे में 300 अंक के 100 प्रश्न होते हैं और हर गलत उत्तर पर 1 अंक कटता है। यह केवल तय करता है कि कौन टियर-2 में जाएगा, जो लिखित भाग वाला विषय ज्ञान का पेपर है। अंतिम सूची टियर-2 (85%) और साक्षात्कार (15%) से बनती है।',
    ],
  },
  prepTips: {
    en: [
      'A wrong answer costs 1 mark against 3 for a right one, so skip a question when you cannot rule out at least two options.',
      'Practise the reasoning, maths, general knowledge and English sets on this site for four of the six Tier-1 parts.',
      'Basic Computer Literacy is 20 questions (60 marks): learn computer basics such as parts, files, shortcuts, the internet and email.',
      'Tier-1 only screens you, so start Tier-2 subject study early, including writing short answers for the descriptive part.',
    ],
    hi: [
      'गलत उत्तर पर 1 अंक कटता है और सही पर 3 मिलते हैं, इसलिए अगर कम से कम दो विकल्प न हटा सकें तो प्रश्न छोड़ दें।',
      'टियर-1 के छह में से चार भागों के लिए इस साइट के रीज़निंग, गणित, सामान्य ज्ञान और अंग्रेज़ी सेट का अभ्यास करें।',
      'बुनियादी कंप्यूटर साक्षरता में 20 प्रश्न (60 अंक) हैं: कंप्यूटर के भाग, फ़ाइलें, शॉर्टकट, इंटरनेट और ईमेल जैसी बुनियादी बातें सीखें।',
      'टियर-1 केवल स्क्रीनिंग है, इसलिए टियर-2 के विषय की पढ़ाई जल्दी शुरू करें, वर्णनात्मक भाग के लिए छोटे उत्तर लिखने का अभ्यास भी।',
    ],
  },
};
