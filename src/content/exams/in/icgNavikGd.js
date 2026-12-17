// Exam pack: Indian Coast Guard Navik (General Duty) Stage I computer based exam, from the CGEPT 01/2025 notice and the ICG Navik GD page.
const notice = 'https://joinindiancoastguard.cdac.in/cgept/assets/img/news/CGEPT01-2025adv.pdf';
const page = 'https://joinindiancoastguard.cdac.in/cgept/careerOpportunity/navik/gd';
const sscNotice = 'https://indiancoastguard.gov.in/registration-process-cgept-0127-cgept-0227-batches-scheduled-commence-06-oct-26-all-candidates-are';

export default {
  id: 'icg-navik-gd',
  country: 'in',
  group: 'defence',
  name: { en: 'Coast Guard Navik GD', hi: 'कोस्ट गार्ड नाविक GD' },
  fullName: { en: 'Indian Coast Guard Navik (General Duty), Stage I computer based exam (CGEPT)', hi: 'भारतीय तटरक्षक बल नाविक (सामान्य ड्यूटी), चरण I कंप्यूटर आधारित परीक्षा (CGEPT)' },
  // The 2027 batches are run through the SSC portal and their notice could not be read, so the CGEPT 01/2025 pattern is shown without a mock test.
  patternConfirmed: false,
  minutes: 75,
  marksPerQuestion: 1,
  negative: { value: 0, label: { en: 'no negative marking (CGEPT 01/2025 notice)', hi: 'कोई नेगेटिव मार्किंग नहीं (CGEPT 01/2025 की सूचना)' } },
  sections: [
    { subject: 'maths', name: { en: 'Section I: Mathematics', hi: 'भाग I: गणित' }, questions: 20 },
    { subject: 'science', name: { en: 'Section I: Science', hi: 'भाग I: विज्ञान' }, questions: 10 },
    { subject: 'english', name: { en: 'Section I: English', hi: 'भाग I: अंग्रेज़ी' }, questions: 15 },
    { subject: 'reasoning', name: { en: 'Section I: Reasoning', hi: 'भाग I: रीज़निंग' }, questions: 10 },
    { subject: 'awareness', name: { en: 'Section I: General Knowledge', hi: 'भाग I: सामान्य ज्ञान' }, questions: 5 },
    { subject: 'maths', name: { en: 'Section II: Mathematics (class 11 and 12)', hi: 'भाग II: गणित (कक्षा 11 और 12)' }, questions: 25 },
    { subject: 'science', name: { en: 'Section II: Physics (class 11 and 12)', hi: 'भाग II: भौतिकी (कक्षा 11 और 12)' }, questions: 25 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'Indian Coast Guard, CGEPT 01/2025 notice, para 6(a)', url: notice },
  official: { name: { en: 'Indian Coast Guard, indiancoastguard.gov.in', hi: 'भारतीय तटरक्षक बल, indiancoastguard.gov.in' }, url: 'https://indiancoastguard.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Stage I exam (CGEPT 01/2025)', hi: 'चरण I परीक्षा (CGEPT 01/2025)' },
      value: { en: 'Section I: 60 questions, 60 marks, 45 minutes, class 10 CBSE level. Section II: 50 questions, 50 marks, 30 minutes, class 11 and 12 Maths and Physics. Four options per question, no negative marking.', hi: 'भाग I: 60 प्रश्न, 60 अंक, 45 मिनट, कक्षा 10 CBSE स्तर। भाग II: 50 प्रश्न, 50 अंक, 30 मिनट, कक्षा 11 और 12 का गणित और भौतिकी। हर प्रश्न में चार विकल्प, कोई नेगेटिव मार्किंग नहीं।' },
      ref: { en: 'CGEPT 01/2025 notice, para 6(a)', hi: 'CGEPT 01/2025 की सूचना, पैरा 6(a)' },
      url: notice,
    },
    {
      label: { en: 'Pass marks (CGEPT 01/2025)', hi: 'पास होने के अंक (CGEPT 01/2025)' },
      value: { en: 'Section I: 30 (UR, EWS, OBC) or 27 (SC, ST). Section II: 20 or 17. Each section must be passed separately.', hi: 'भाग I: 30 (UR, EWS, OBC) या 27 (SC, ST)। भाग II: 20 या 17। हर भाग अलग से पास करना ज़रूरी है।' },
      ref: { en: 'CGEPT 01/2025 notice, para 6(a)', hi: 'CGEPT 01/2025 की सूचना, पैरा 6(a)' },
      url: notice,
    },
    {
      label: { en: 'Later stages', hi: 'आगे के चरण' },
      value: { en: 'Stage II: assessment and adaptability test (qualifying only), physical fitness test, document check and medical. Stage III: final medical at INS Chilka and documents. The merit list uses Stage I marks.', hi: 'चरण II: असेसमेंट और अडैप्टेबिलिटी टेस्ट (केवल क्वालिफ़ाइंग), शारीरिक दक्षता परीक्षा, दस्तावेज़ जाँच और मेडिकल। चरण III: INS चिल्का में अंतिम मेडिकल और दस्तावेज़। मेरिट सूची चरण I के अंकों से बनती है।' },
      ref: { en: 'ICG Navik GD page, selection stages; CGEPT 01/2025 notice, para 6(b)', hi: 'ICG नाविक GD पेज, चयन के चरण; CGEPT 01/2025 की सूचना, पैरा 6(b)' },
      url: page,
    },
    {
      label: { en: 'Physical fitness test', hi: 'शारीरिक दक्षता परीक्षा' },
      value: { en: '1.6 km run in 7 minutes, 20 squat-ups (uthak baithak) and 10 push-ups, done one after another without a break.', hi: '1.6 किमी दौड़ 7 मिनट में, 20 उठक-बैठक और 10 पुश-अप, बिना रुके एक के बाद एक।' },
      ref: { en: 'CGEPT 01/2025 notice, para 6(b)', hi: 'CGEPT 01/2025 की सूचना, पैरा 6(b)' },
      url: notice,
    },
    {
      label: { en: 'Height', hi: 'लंबाई' },
      value: { en: 'At least 157 cm, with up to 5 cm relaxation for domiciles of listed north-eastern states, Garhwal, Sikkim and Andaman and Nicobar, and up to 2 cm for Lakshadweep.', hi: 'कम से कम 157 सेमी; सूची में दिए पूर्वोत्तर राज्यों, गढ़वाल, सिक्किम और अंडमान-निकोबार के निवासियों को 5 सेमी तक और लक्षद्वीप को 2 सेमी तक छूट।' },
      ref: { en: 'CGEPT 01/2025 notice, para 11(b)', hi: 'CGEPT 01/2025 की सूचना, पैरा 11(b)' },
      url: notice,
    },
    {
      label: { en: 'Education and age', hi: 'शिक्षा और आयु' },
      value: { en: 'Class 12 passed with Maths and Physics from a COBSE recognised board. Age 18 to 22 years, with 5 years relaxation for SC/ST and 3 years for OBC (non-creamy) on reserved posts.', hi: 'COBSE से मान्यता प्राप्त बोर्ड से गणित और भौतिकी के साथ 12वीं पास। आयु 18 से 22 वर्ष; आरक्षित पदों पर SC/ST को 5 वर्ष और OBC (नॉन-क्रीमी) को 3 वर्ष की छूट।' },
      ref: { en: 'ICG Navik GD page; CGEPT 01/2025 notice, paras 2(a) and 3', hi: 'ICG नाविक GD पेज; CGEPT 01/2025 की सूचना, पैरा 2(a) और 3' },
      url: page,
    },
    {
      label: { en: '2027 batches', hi: '2027 के बैच' },
      value: { en: 'Registration for CGEPT-01/27 and CGEPT-02/27 started on 06 Oct 2026 through the Staff Selection Commission website, ssc.gov.in.', hi: 'CGEPT-01/27 और CGEPT-02/27 का पंजीकरण 06 अक्टूबर 2026 से कर्मचारी चयन आयोग की वेबसाइट ssc.gov.in से शुरू हुआ।' },
      ref: { en: 'Indian Coast Guard notice of 05.10.2026', hi: 'भारतीय तटरक्षक बल की 05.10.2026 की सूचना' },
      url: sscNotice,
    },
  ],
  pay: [
    {
      label: { en: 'Navik (General Duty)', hi: 'नाविक (सामान्य ड्यूटी)' },
      value: { en: 'Basic pay Rs. 21,700 (Pay Level 3), plus dearness allowance and other allowances.', hi: 'मूल वेतन ₹21,700 (पे लेवल 3), साथ में महंगाई भत्ता और दूसरे भत्ते।' },
      ref: { en: 'CGEPT 01/2025 notice, para 15(a)', hi: 'CGEPT 01/2025 की सूचना, पैरा 15(a)' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'The CGEPT-01/27 and 02/27 notice: these batches are registered through ssc.gov.in, which we could not read, so the exam pattern may have changed since the 01/2025 notice.',
      'Vacancies and exam dates for the 2027 batches.',
    ],
    hi: [
      'CGEPT-01/27 और 02/27 की सूचना: इन बैचों का पंजीकरण ssc.gov.in से होता है, जिसे हम पढ़ नहीं पाए, इसलिए 01/2025 की सूचना के बाद परीक्षा का पैटर्न बदल सकता है।',
      '2027 के बैचों की रिक्तियाँ और परीक्षा की तारीख़ें।',
    ],
  },
  intro: {
    en: [
      'Navik (General Duty) is a sailor post in the Indian Coast Guard for class 12 pass candidates with Maths and Physics. In the CGEPT 01/2025 notice, Stage I was a computer based exam of 110 questions in two sections, one mark each, with no negative marking.',
      'Section I (60 questions, 45 minutes) is at class 10 level: maths, science, English, reasoning and general knowledge. Section II (50 questions, 30 minutes) is class 11 and 12 Maths and Physics. Each section must be passed on its own.',
    ],
    hi: [
      'नाविक (सामान्य ड्यूटी) भारतीय तटरक्षक बल में नाविक का पद है, गणित और भौतिकी के साथ 12वीं पास उम्मीदवारों के लिए। CGEPT 01/2025 की सूचना में चरण I दो भागों में 110 प्रश्नों की कंप्यूटर आधारित परीक्षा थी, हर प्रश्न 1 अंक का, कोई नेगेटिव मार्किंग नहीं।',
      'भाग I (60 प्रश्न, 45 मिनट) कक्षा 10 के स्तर का है: गणित, विज्ञान, अंग्रेज़ी, रीज़निंग और सामान्य ज्ञान। भाग II (50 प्रश्न, 30 मिनट) कक्षा 11 और 12 का गणित और भौतिकी है। हर भाग अलग से पास करना होता है।',
    ],
  },
  prepTips: {
    en: [
      'Section I is class 10 level, so the maths, science, English and reasoning sets on this site fit it well.',
      'Section II needs class 11 and 12 Maths and Physics: study those from your school books, because our sets are class 10 level.',
      'There was no negative marking in the 01/2025 notice, so answer every question; check the newest notice for any change.',
      'Train for the 1.6 km run in 7 minutes followed straight away by squats and push-ups.',
    ],
    hi: [
      'भाग I कक्षा 10 के स्तर का है, इसलिए इस साइट के गणित, विज्ञान, अंग्रेज़ी और रीज़निंग सेट इसके लिए ठीक हैं।',
      'भाग II के लिए कक्षा 11 और 12 का गणित और भौतिकी चाहिए: इसे स्कूल की किताबों से पढ़ें, क्योंकि हमारे सेट कक्षा 10 के स्तर के हैं।',
      '01/2025 की सूचना में नेगेटिव मार्किंग नहीं थी, इसलिए हर प्रश्न का उत्तर दें; नई सूचना में बदलाव ज़रूर देखें।',
      '1.6 किमी दौड़ 7 मिनट में और उसके तुरंत बाद उठक-बैठक और पुश-अप का अभ्यास करें।',
    ],
  },
};
