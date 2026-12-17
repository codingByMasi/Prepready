// Exam pack: SBI Probationary Officers, Phase I preliminary exam, from SBI's December 2024 advertisement.
const advt = 'https://sbi.co.in/documents/77530/43947057/26122024_Detailed_Adv.2024_27.12.2024.pdf';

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
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: 40 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude', hi: 'संख्यात्मक अभियोग्यता (Quantitative Aptitude)' }, questions: 30 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 30 },
  ],
  // The English practice pool (77 questions) is too small for three mocks of this exam without many repeats.
  mock: false,
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SBI advertisement CRPD/PO/2024-25/22 (December 2024), selection procedure', url: advt },
  official: { name: { en: 'State Bank of India careers, sbi.bank.in', hi: 'भारतीय स्टेट बैंक करियर, sbi.bank.in' }, url: 'https://sbi.bank.in/web/careers/current-openings' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Newest notice read', hi: 'पढ़ी गई सबसे नई विज्ञप्ति' },
      value: { en: 'Advertisement CRPD/PO/2024-25/22 (December 2024, 600 posts). SBI has run later PO recruitments (CRPD/PO/2025-26/04 of 24.06.2025, and a 2026-27 round); we could not open those notices, so check the newest one before the exam.', hi: 'विज्ञापन CRPD/PO/2024-25/22 (दिसंबर 2024, 600 पद)। SBI ने इसके बाद भी PO भर्ती निकाली है (24.06.2025 का CRPD/PO/2025-26/04 और 2026-27 की भर्ती); वे विज्ञप्तियाँ हम खोल नहीं पाए, इसलिए परीक्षा से पहले सबसे नई विज्ञप्ति देखें।' },
      ref: { en: '2024 advertisement, cover page and vacancy table', hi: '2024 का विज्ञापन, पहला पेज और रिक्ति तालिका' },
      url: advt,
    },
    {
      label: { en: 'Age (2024 notice)', hi: 'आयु (2024 की विज्ञप्ति)' },
      value: { en: '21 to 30 years on 01.04.2024 (born 02.04.1994 to 01.04.2003). Relaxation: OBC 3, SC/ST 5 years, and more for PwBD and ex-servicemen.', hi: '01.04.2024 को 21 से 30 वर्ष (जन्म 02.04.1994 से 01.04.2003)। छूट: OBC 3, SC/ST 5 वर्ष, और PwBD व पूर्व सैनिकों को ज़्यादा।' },
      ref: { en: '2024 advertisement, section 1.A', hi: '2024 का विज्ञापन, खंड 1.A' },
      url: advt,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'Graduation in any discipline from a recognised university. Final year students could apply provisionally.', hi: 'किसी मान्यता प्राप्त विश्वविद्यालय से किसी भी विषय में स्नातक। अंतिम वर्ष के छात्र अस्थायी रूप से आवेदन कर सकते थे।' },
      ref: { en: '2024 advertisement, section 1.B', hi: '2024 का विज्ञापन, खंड 1.B' },
      url: advt,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'Phase I preliminary exam (no sectional cut-off), Phase II main exam (200 marks objective in 3 hours plus a 50-mark descriptive test in 30 minutes), Phase III psychometric test, group exercise (20 marks) and interview (30 marks).', hi: 'चरण I प्रारंभिक परीक्षा (कोई सेक्शन कट-ऑफ़ नहीं), चरण II मुख्य परीक्षा (3 घंटे में 200 अंक की वस्तुनिष्ठ परीक्षा और 30 मिनट में 50 अंक की वर्णनात्मक परीक्षा), चरण III साइकोमेट्रिक टेस्ट, ग्रुप एक्सरसाइज़ (20 अंक) और इंटरव्यू (30 अंक)।' },
      ref: { en: '2024 advertisement, selection procedure', hi: '2024 का विज्ञापन, चयन प्रक्रिया' },
      url: advt,
    },
    {
      label: { en: 'Final merit', hi: 'अंतिम मेरिट' },
      value: { en: 'Preliminary marks are not counted. Phase II marks are scaled to 75 and Phase III marks to 25.', hi: 'प्रारंभिक परीक्षा के अंक नहीं जुड़ते। चरण II के अंक 75 में और चरण III के अंक 25 में बदले जाते हैं।' },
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
  intro: {
    en: [
      'SBI PO is the State Bank of India exam for Probationary Officers. In SBI\'s December 2024 advertisement, the preliminary exam had 100 questions for 100 marks in one hour: English Language 40, Quantitative Aptitude 30 and Reasoning Ability 30, each with 20 minutes.',
      'A wrong answer costs one fourth of the mark. Preliminary marks only decide who goes to the main exam; the final list is made from the main exam and the group exercise and interview.',
    ],
    hi: [
      'SBI PO भारतीय स्टेट बैंक में परिवीक्षाधीन अधिकारी की भर्ती परीक्षा है। SBI के दिसंबर 2024 के विज्ञापन में प्रारंभिक परीक्षा में एक घंटे में 100 अंक के 100 प्रश्न थे: अंग्रेज़ी भाषा 40, संख्यात्मक अभियोग्यता 30 और तर्कशक्ति 30, हर भाग के लिए 20 मिनट।',
      'गलत उत्तर पर उस प्रश्न के अंक का एक-चौथाई कटता है। प्रारंभिक परीक्षा के अंक सिर्फ़ मुख्य परीक्षा के लिए चुनते हैं; अंतिम सूची मुख्य परीक्षा, ग्रुप एक्सरसाइज़ और इंटरव्यू से बनती है।',
    ],
  },
  prepTips: {
    en: [
      'English has the most questions in this prelims (40 of 100): read one passage a day and practise grammar sets.',
      'Each section has its own 20 minutes, so practise every section on its own timer.',
      'Start main exam topics (data interpretation, banking awareness, letter and essay writing) early, because the final list counts only the later stages.',
    ],
    hi: [
      'इस प्रारंभिक परीक्षा में सबसे ज़्यादा प्रश्न अंग्रेज़ी के हैं (100 में 40): रोज़ एक गद्यांश पढ़ें और व्याकरण के सेट करें।',
      'हर भाग के अपने 20 मिनट हैं, इसलिए हर भाग का अभ्यास अलग टाइमर से करें।',
      'मुख्य परीक्षा के विषय (डेटा इंटरप्रिटेशन, बैंकिंग जागरूकता, पत्र और निबंध लेखन) जल्दी शुरू करें, क्योंकि अंतिम सूची में सिर्फ़ बाद के चरण गिने जाते हैं।',
    ],
  },
};
