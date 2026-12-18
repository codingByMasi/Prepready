// Exam pack: SBI Probationary Officers, Phase I preliminary exam, from SBI's 2024 advertisement and its 2026-27 notices.
const advt = 'https://sbi.co.in/documents/77530/43947057/26122024_Detailed_Adv.2024_27.12.2024.pdf';
const mains2026 = 'https://sbi.bank.in/documents/77530/59067274/02092026SBIPOMainsEnglish.pdf';
const hindiAdvt2026 = 'https://sbi.bank.in/documents/77530/57941334/23062026_SBI+_+Detailed+Advt.+PO+26-27_09+-+Hindi.pdf/0f0ff4e1-2ef6-1e3f-719f-bb95ec1a2e13?t=1782216346313';
const psychometric2026 = 'https://sbi.bank.in/webfiles/uploads/files_2627/11/Notice_for_Psychometric_Test.pdf';
export default {
  id: 'sbi-po',
  country: 'in',
  group: 'banking',
  name: { en: 'SBI PO', hi: 'SBI PO' },
  fullName: { en: 'State Bank of India Probationary Officers, Phase I preliminary exam', hi: 'भारतीय स्टेट बैंक परिवीक्षाधीन अधिकारी (PO), चरण I प्रारंभिक परीक्षा' },
  minutes: 60,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (one fourth of the mark)', hi: '−0.25 अंक (अंक का एक-चौथाई)' } },
  sections: [
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: 40, minutes: 20 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude', hi: 'संख्यात्मक अभियोग्यता (Quantitative Aptitude)' }, questions: 30, minutes: 20 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 30, minutes: 20 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SBI advertisement CRPD/PO/2024-25/22 (December 2024), selection procedure; the same section counts and times appear in the Hindi advertisement CRPD/PO/2026-27/09 (18.06.2026)', url: advt },
  official: { name: { en: 'State Bank of India careers, sbi.bank.in', hi: 'भारतीय स्टेट बैंक करियर, sbi.bank.in' }, url: 'https://sbi.bank.in/web/careers/current-openings' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Newest notice (2026)', hi: 'सबसे नई विज्ञप्ति (2026)' },
      value: { en: 'Advertisement CRPD/PO/2026-27/09 of 18.06.2026, 1,500 posts (1,446 regular and 54 backlog). The main exam was held on 12.09.2026 and the psychometric test on 31.10.2026.', hi: '18.06.2026 का विज्ञापन CRPD/PO/2026-27/09, 1,500 पद (1,446 नियमित और 54 बैकलॉग)। मुख्य परीक्षा 12.09.2026 को और साइकोमेट्रिक टेस्ट 31.10.2026 को हुआ।' },
      ref: { en: '2026 Hindi advertisement, cover page and vacancy table; 2026 main exam booklet, first page', hi: '2026 का हिंदी विज्ञापन, पहला पेज और रिक्ति तालिका; 2026 मुख्य परीक्षा पुस्तिका, पहला पेज' },
      url: hindiAdvt2026,
    },
    {
      label: { en: 'Age (2024 notice)', hi: 'आयु (2024 की विज्ञप्ति)' },
      value: { en: '21 to 30 years on 01.04.2024 (born 02.04.1994 to 01.04.2003). Relaxation: OBC 3, SC/ST 5 years, and more for PwBD and ex-servicemen.', hi: '01.04.2024 को 21 से 30 वर्ष (जन्म 02.04.1994 से 01.04.2003)। छूट: OBC 3, SC/ST 5 वर्ष, और PwBD व पूर्व सैनिकों को ज़्यादा।' },
      ref: { en: '2024 advertisement, section 1.A', hi: '2024 का विज्ञापन, खंड 1.A' },
      url: advt,
    },
    {
      label: { en: 'Education (2024 notice)', hi: 'शिक्षा (2024 की विज्ञप्ति)' },
      value: { en: 'Graduation in any discipline from a recognised university. Final year students could apply provisionally.', hi: 'किसी मान्यता प्राप्त विश्वविद्यालय से किसी भी विषय में स्नातक। अंतिम वर्ष के छात्र अस्थायी रूप से आवेदन कर सकते थे।' },
      ref: { en: '2024 advertisement, section 1.B', hi: '2024 का विज्ञापन, खंड 1.B' },
      url: advt,
    },
    {
      label: { en: 'Main exam (2026)', hi: 'मुख्य परीक्षा (2026)' },
      value: { en: 'Objective test of 170 questions for 200 marks in 3 hours: Reasoning and Computer Aptitude 40 (60 marks, 50 min), Data Analysis and Interpretation 30 (60 marks, 45 min), General Awareness/Economy/Banking Knowledge 60 (60 marks, 45 min), English Language 40 (20 marks, 40 min). A wrong answer costs one fourth of that question\'s marks. Each test has a minimum mark.', hi: '3 घंटे में 200 अंक के 170 प्रश्नों की वस्तुनिष्ठ परीक्षा: तर्कशक्ति और कंप्यूटर अभियोग्यता 40 (60 अंक, 50 मिनट), डेटा विश्लेषण और व्याख्या 30 (60 अंक, 45 मिनट), सामान्य जागरूकता/अर्थव्यवस्था/बैंकिंग ज्ञान 60 (60 अंक, 45 मिनट), अंग्रेज़ी भाषा 40 (20 अंक, 40 मिनट)। गलत उत्तर पर उस प्रश्न के अंकों का एक-चौथाई कटता है। हर टेस्ट में न्यूनतम अंक लाने होते हैं।' },
      ref: { en: '2026 main exam booklet (Advt. CRPD/PO/2026-27/09), test table', hi: '2026 मुख्य परीक्षा पुस्तिका (विज्ञापन CRPD/PO/2026-27/09), टेस्ट तालिका' },
      url: mains2026,
    },
    {
      label: { en: 'Descriptive test (2026)', hi: 'वर्णनात्मक परीक्षा (2026)' },
      value: { en: '30 marks in 30 minutes, typed in English, right after the objective test: answer 3 of 6 questions, one each on email (10), situation analysis (10) and report or precis (10).', hi: '30 मिनट में 30 अंक, अंग्रेज़ी में टाइप करके, वस्तुनिष्ठ परीक्षा के तुरंत बाद: 6 में से 3 प्रश्नों के उत्तर, ईमेल (10), स्थिति विश्लेषण (10) और रिपोर्ट या सारांश (10) पर एक-एक।' },
      ref: { en: '2026 main exam booklet, descriptive test', hi: '2026 मुख्य परीक्षा पुस्तिका, वर्णनात्मक परीक्षा' },
      url: mains2026,
    },
    {
      label: { en: 'Phase III (2026)', hi: 'चरण III (2026)' },
      value: { en: 'A psychometric test, which you must take to go on to the group exercise and interview (in 2026 it was held online on 31.10.2026, with a re-test on 23.11.2026 for those who missed it). The 2024 notice gave the group exercise 20 marks and the interview 30 marks.', hi: 'साइकोमेट्रिक टेस्ट, जिसे देना ग्रुप एक्सरसाइज़ और इंटरव्यू के लिए ज़रूरी है (2026 में यह 31.10.2026 को ऑनलाइन हुआ, और छूट जाने वालों के लिए 23.11.2026 को दोबारा)। 2024 की विज्ञप्ति में ग्रुप एक्सरसाइज़ के 20 अंक और इंटरव्यू के 30 अंक थे।' },
      ref: { en: '2026 psychometric test notice; 2024 advertisement, selection procedure', hi: '2026 साइकोमेट्रिक टेस्ट सूचना; 2024 का विज्ञापन, चयन प्रक्रिया' },
      url: psychometric2026,
    },
    {
      label: { en: 'Final merit (2024 notice)', hi: 'अंतिम मेरिट (2024 की विज्ञप्ति)' },
      value: { en: 'Preliminary marks are not counted. In the 2024 notice, Phase II marks were scaled to 75 and Phase III marks to 25.', hi: 'प्रारंभिक परीक्षा के अंक नहीं जुड़ते। 2024 की विज्ञप्ति में चरण II के अंक 75 में और चरण III के अंक 25 में बदले गए थे।' },
      ref: { en: '2024 advertisement, selection procedure', hi: '2024 का विज्ञापन, चयन प्रक्रिया' },
      url: advt,
    },
  ],
  pay: [
    {
      label: { en: 'Probationary Officer (2024 notice)', hi: 'परिवीक्षाधीन अधिकारी (2024 की विज्ञप्ति)' },
      value: { en: 'Junior Management Grade Scale-I. Starting basic pay ₹48,480 plus 4 advance increments, in the scale 48480-2000/7-62480-2340/2-67160-2680/7-85920.', hi: 'जूनियर मैनेजमेंट ग्रेड स्केल-I। शुरुआती मूल वेतन ₹48,480 और 4 अग्रिम वेतन वृद्धि, वेतनमान 48480-2000/7-62480-2340/2-67160-2680/7-85920।' },
      ref: { en: '2024 advertisement, section 7 (emoluments)', hi: '2024 का विज्ञापन, खंड 7 (परिलब्धियाँ)' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'Marks per question and negative marking in the 2026 preliminary exam: the 2026 preliminary handout and English advertisement could not be opened, so the one-fourth penalty shown here is from the 2024 notice.',
      'Age limit, education cut-off date and pay for 2026: read only from the Hindi advertisement, whose old font could not be read reliably (it appears to say 21 to 30 years on 01.04.2026 and graduation by 30.09.2026).',
      'How Phase II and Phase III marks are weighted in the 2026 final list.',
      'Category-wise vacancies for 2026.',
    ],
    hi: [
      '2026 की प्रारंभिक परीक्षा में प्रति प्रश्न अंक और नेगेटिव मार्किंग: 2026 की प्रारंभिक सूचना पुस्तिका और अंग्रेज़ी विज्ञापन खुल नहीं पाए, इसलिए यहाँ दिखाई गई एक-चौथाई कटौती 2024 की विज्ञप्ति से है।',
      '2026 की आयु सीमा, शिक्षा की अंतिम तिथि और वेतन: सिर्फ़ हिंदी विज्ञापन से पढ़े गए, जिसका पुराना फ़ॉन्ट ठीक से पढ़ा नहीं जा सका (उसमें 01.04.2026 को 21 से 30 वर्ष और 30.09.2026 तक स्नातक लिखा लगता है)।',
      '2026 की अंतिम सूची में चरण II और चरण III के अंकों का भार।',
      '2026 की वर्गवार रिक्तियाँ।',
    ],
  },
  intro: {
    en: [
      'SBI PO is the State Bank of India exam for Probationary Officers. In SBI\'s December 2024 advertisement, the preliminary exam had 100 questions for 100 marks in one hour: English Language 40, Quantitative Aptitude 30 and Reasoning Ability 30, each with 20 minutes. The 2026-27 advertisement shows the same sections and times.',
      'In the 2024 notice a wrong answer cost one fourth of the mark. Preliminary marks only decide who goes to the main exam; the final list is made from the main exam (170 questions for 200 marks, plus a 30-mark descriptive test in 2026) and the group exercise and interview.',
    ],
    hi: [
      'SBI PO भारतीय स्टेट बैंक में परिवीक्षाधीन अधिकारी की भर्ती परीक्षा है। SBI के दिसंबर 2024 के विज्ञापन में प्रारंभिक परीक्षा में एक घंटे में 100 अंक के 100 प्रश्न थे: अंग्रेज़ी भाषा 40, संख्यात्मक अभियोग्यता 30 और तर्कशक्ति 30, हर भाग के लिए 20 मिनट। 2026-27 के विज्ञापन में भी यही भाग और समय हैं।',
      '2024 की विज्ञप्ति में गलत उत्तर पर उस प्रश्न के अंक का एक-चौथाई कटता था। प्रारंभिक परीक्षा के अंक सिर्फ़ मुख्य परीक्षा के लिए चुनते हैं; अंतिम सूची मुख्य परीक्षा (2026 में 200 अंक के 170 प्रश्न और 30 अंक की वर्णनात्मक परीक्षा), ग्रुप एक्सरसाइज़ और इंटरव्यू से बनती है।',
    ],
  },
  prepTips: {
    en: [
      'English has the most questions in this prelims (40 of 100): read one passage a day and practise grammar sets.',
      'Each section has its own 20 minutes, so practise every section on its own timer.',
      'Start main exam topics (data interpretation, banking awareness, email and report writing) early, because the final list counts only the later stages.',
    ],
    hi: [
      'इस प्रारंभिक परीक्षा में सबसे ज़्यादा प्रश्न अंग्रेज़ी के हैं (100 में 40): रोज़ एक गद्यांश पढ़ें और व्याकरण के सेट करें।',
      'हर भाग के अपने 20 मिनट हैं, इसलिए हर भाग का अभ्यास अलग टाइमर से करें।',
      'मुख्य परीक्षा के विषय (डेटा इंटरप्रिटेशन, बैंकिंग जागरूकता, ईमेल और रिपोर्ट लेखन) जल्दी शुरू करें, क्योंकि अंतिम सूची में सिर्फ़ बाद के चरण गिने जाते हैं।',
    ],
  },
};
