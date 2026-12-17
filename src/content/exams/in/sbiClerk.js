// Exam pack: SBI Junior Associates (Customer Support and Sales), the SBI Clerk preliminary exam, from SBI advertisements we could read.
const advt2023 = 'https://sbi.co.in/documents/77530/36548767/161123-JA+2023-Detailed+Advt.pdf/';
const advt2024 = 'https://sbi.co.in/documents/77530/0/07122024-JA+2024-Ladakh-Detailed+Advt.pdf/29ec9d4e-606b-59f9-b36d-56f32853005b';

export default {
  id: 'sbi-clerk',
  country: 'in',
  group: 'banking',
  name: { en: 'SBI Clerk', hi: 'SBI क्लर्क' },
  fullName: { en: 'SBI Junior Associates (Customer Support and Sales), preliminary exam', hi: 'SBI जूनियर एसोसिएट (ग्राहक सहायता और बिक्री), प्रारंभिक परीक्षा' },
  minutes: 60,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (one fourth of the mark)', hi: '−0.25 अंक (अंक का एक-चौथाई)' } },
  sections: [
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: 30 },
    { subject: 'maths', name: { en: 'Numerical Ability', hi: 'संख्यात्मक योग्यता (Numerical Ability)' }, questions: 35 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 35 },
  ],
  // The English practice pool (77 questions) is too small for three mocks of this exam without many repeats.
  mock: false,
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SBI Junior Associates advertisement CRPD/CR/2023-24/27 (November 2023), Phase I table; same table in CRPD/CR-SPLDRIVE/2024-25/23 (December 2024)', url: advt2023 },
  official: { name: { en: 'State Bank of India careers, sbi.bank.in', hi: 'भारतीय स्टेट बैंक करियर, sbi.bank.in' }, url: 'https://sbi.bank.in/web/careers/current-openings' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notices read', hi: 'पढ़ी गई विज्ञप्तियाँ' },
      value: { en: 'The all-India advertisement of November 2023 (8,283 regular posts) and the December 2024 special drive for Ladakh (50 posts). Both give the same preliminary and main exam. SBI has run later rounds (CRPD/CR/2025-26/06 and a 2026 round) whose notices we could not open, so check the newest one.', hi: 'नवंबर 2023 का अखिल भारतीय विज्ञापन (8,283 नियमित पद) और दिसंबर 2024 का लद्दाख विशेष अभियान (50 पद)। दोनों में प्रारंभिक और मुख्य परीक्षा एक जैसी है। SBI ने बाद में भी भर्ती निकाली है (CRPD/CR/2025-26/06 और 2026 की भर्ती), जिनकी विज्ञप्तियाँ हम खोल नहीं पाए, इसलिए सबसे नई विज्ञप्ति देखें।' },
      ref: { en: '2023 advertisement, vacancy table; 2024 special drive, cover page', hi: '2023 का विज्ञापन, रिक्ति तालिका; 2024 विशेष अभियान, पहला पेज' },
      url: advt2023,
    },
    {
      label: { en: 'Age (2023 notice)', hi: 'आयु (2023 की विज्ञप्ति)' },
      value: { en: '20 to 28 years on 01.04.2023 (born 02.04.1995 to 01.04.2003), with relaxation for some categories.', hi: '01.04.2023 को 20 से 28 वर्ष (जन्म 02.04.1995 से 01.04.2003), कुछ वर्गों को छूट।' },
      ref: { en: '2023 advertisement, age limit', hi: '2023 का विज्ञापन, आयु सीमा' },
      url: advt2023,
    },
    {
      label: { en: 'Education (2024 notice)', hi: 'शिक्षा (2024 की विज्ञप्ति)' },
      value: { en: 'Graduation in any discipline from a recognised university. Final year students could apply provisionally.', hi: 'किसी मान्यता प्राप्त विश्वविद्यालय से किसी भी विषय में स्नातक। अंतिम वर्ष के छात्र अस्थायी रूप से आवेदन कर सकते थे।' },
      ref: { en: 'December 2024 advertisement, educational qualification', hi: 'दिसंबर 2024 का विज्ञापन, शैक्षिक योग्यता' },
      url: advt2024,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: '190 questions, 200 marks, 2 hours 40 minutes: General/Financial Awareness 50, General English 40, Quantitative Aptitude 50, Reasoning Ability and Computer Aptitude 50. Preliminary marks are not added for selection.', hi: '190 प्रश्न, 200 अंक, 2 घंटे 40 मिनट: सामान्य/वित्तीय जागरूकता 50, सामान्य अंग्रेज़ी 40, संख्यात्मक अभियोग्यता 50, तर्कशक्ति और कंप्यूटर अभियोग्यता 50। चयन में प्रारंभिक परीक्षा के अंक नहीं जुड़ते।' },
      ref: { en: '2023 advertisement, Phase II table', hi: '2023 का विज्ञापन, चरण II तालिका' },
      url: advt2023,
    },
    {
      label: { en: 'Local language test', hi: 'स्थानीय भाषा परीक्षा' },
      value: { en: 'After provisional selection and before joining, a test of the local language chosen in the application. A 10th or 12th certificate showing that language as a subject exempts you. Those not found proficient are disqualified.', hi: 'अस्थायी चयन के बाद और ज्वाइनिंग से पहले, आवेदन में चुनी गई स्थानीय भाषा की परीक्षा। 10वीं या 12वीं के प्रमाणपत्र में वह भाषा पढ़ी हो तो छूट मिलती है। जो प्रवीण नहीं पाए जाते, वे अयोग्य होते हैं।' },
      ref: { en: '2023 advertisement, test of specified opted local language', hi: '2023 का विज्ञापन, चुनी गई स्थानीय भाषा की परीक्षा' },
      url: advt2023,
    },
  ],
  pay: [
    {
      label: { en: 'Junior Associate (December 2024 notice)', hi: 'जूनियर एसोसिएट (दिसंबर 2024 की विज्ञप्ति)' },
      value: { en: 'Starting basic pay ₹26,730 (with two advance increments for graduates), in the scale 24050-1340/3-28070-1650/3-33020-2000/4-41020-2340/7-57400-4400/1-61800-2680/1-64480.', hi: 'शुरुआती मूल वेतन ₹26,730 (स्नातकों को दो अग्रिम वेतन वृद्धि सहित), वेतनमान 24050-1340/3-28070-1650/3-33020-2000/4-41020-2340/7-57400-4400/1-61800-2680/1-64480।' },
      ref: { en: 'December 2024 advertisement, pay', hi: 'दिसंबर 2024 का विज्ञापन, वेतन' },
      url: advt2024,
    },
  ],
  intro: {
    en: [
      'SBI Clerk is the common name for the State Bank of India exam for Junior Associates (Customer Support and Sales). The preliminary exam has 100 questions for 100 marks in one hour: English Language 30, Numerical Ability 35 and Reasoning Ability 35, each with 20 minutes.',
      'A wrong answer costs one fourth of the mark. Those who pass the prelims take a 200-mark main exam, and the selected candidates also take a test of the local language they chose.',
    ],
    hi: [
      'SBI क्लर्क भारतीय स्टेट बैंक की जूनियर एसोसिएट (ग्राहक सहायता और बिक्री) भर्ती परीक्षा का आम नाम है। प्रारंभिक परीक्षा में एक घंटे में 100 अंक के 100 प्रश्न होते हैं: अंग्रेज़ी भाषा 30, संख्यात्मक योग्यता 35 और तर्कशक्ति 35, हर भाग के लिए 20 मिनट।',
      'गलत उत्तर पर उस प्रश्न के अंक का एक-चौथाई कटता है। प्रारंभिक परीक्षा पास करने वाले 200 अंक की मुख्य परीक्षा देते हैं, और चुने गए उम्मीदवार अपनी चुनी स्थानीय भाषा की परीक्षा भी देते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Each section has its own 20 minutes: practise maths and reasoning sets of 35 questions in 20 minutes.',
      'Only the main exam decides the merit list, so add general and financial awareness to your daily reading early.',
      'If you plan to apply in another state, check that you can pass the test of that state\'s language.',
    ],
    hi: [
      'हर भाग के अपने 20 मिनट हैं: गणित और रीज़निंग के 35 प्रश्न 20 मिनट में करने का अभ्यास करें।',
      'मेरिट सूची सिर्फ़ मुख्य परीक्षा से बनती है, इसलिए सामान्य और वित्तीय जागरूकता को जल्दी से रोज़ की पढ़ाई में जोड़ें।',
      'अगर दूसरे राज्य के लिए आवेदन करना है, तो देख लें कि उस राज्य की भाषा की परीक्षा पास कर सकेंगे।',
    ],
  },
};
