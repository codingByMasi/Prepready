// Exam pack: LIC Assistant Administrative Officer (Generalist) preliminary exam, from the 2025 LIC notice (32nd batch).
const notice = 'https://licindia.in/documents/d/guest/aao-generalist-notification-2025-final';
const page = 'https://licindia.in/recruitment-of-aao-generalists/-specialists/-assistant-engineers-2025';

export default {
  id: 'lic-aao',
  country: 'in',
  group: 'banking',
  name: { en: 'LIC AAO (Generalist)', hi: 'LIC AAO (जनरलिस्ट)' },
  fullName: { en: 'Life Insurance Corporation of India, Assistant Administrative Officer (Generalist), preliminary exam', hi: 'भारतीय जीवन बीमा निगम, सहायक प्रशासनिक अधिकारी (जनरलिस्ट), प्रारंभिक परीक्षा' },
  minutes: 60,
  marksPerQuestion: 1,
  // English is qualifying only, so the ranking total is 70 of the 100 questions' marks, as the notice's table shows.
  totalMarks: 70,
  negative: { value: 0, label: { en: 'no negative marking', hi: 'कोई नेगेटिव मार्किंग नहीं' } },
  sections: [
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 35 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude', hi: 'संख्यात्मक अभियोग्यता (Quantitative Aptitude)' }, questions: 35 },
    { subject: 'english', name: { en: 'English Language (qualifying, marks not counted for ranking)', hi: 'अंग्रेज़ी भाषा (केवल पास होना है, रैंकिंग में अंक नहीं गिने जाते)' }, questions: 30 },
  ],
  // English is qualifying and not counted, but our mock tests add every section to the score, so a mock would show a wrong total; there is no mock test.
  mock: false,
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'LIC, Recruitment of AAO (Generalist) 32nd batch, 2025 notice, section 9 (Phase I)', url: notice },
  official: { name: { en: 'Life Insurance Corporation of India, licindia.in', hi: 'भारतीय जीवन बीमा निगम, licindia.in' }, url: 'https://licindia.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice read', hi: 'पढ़ी गई विज्ञप्ति' },
      value: { en: '2025 notice for the 32nd batch of AAO (Generalist): 350 posts (341 current and 9 backlog). Preliminary exam 03.10.2025, main exam 08.11.2025.', hi: 'AAO (जनरलिस्ट) 32वें बैच की 2025 की विज्ञप्ति: 350 पद (341 इस वर्ष के और 9 बैकलॉग)। प्रारंभिक परीक्षा 03.10.2025, मुख्य परीक्षा 08.11.2025।' },
      ref: { en: '2025 notice, vacancies and tentative dates', hi: '2025 की विज्ञप्ति, रिक्तियाँ और संभावित तारीख़ें' },
      url: notice,
    },
    {
      label: { en: 'Age (2025 notice)', hi: 'आयु (2025 की विज्ञप्ति)' },
      value: { en: '21 to 30 years on 01.08.2025 (born 02.08.1995 to 01.08.2004), with relaxation for some categories.', hi: '01.08.2025 को 21 से 30 वर्ष (जन्म 02.08.1995 से 01.08.2004), कुछ वर्गों को छूट।' },
      ref: { en: '2025 notice, age limit', hi: '2025 की विज्ञप्ति, आयु सीमा' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A bachelor\'s degree in any discipline from a recognised Indian university or institution, with the result declared on or before 01.08.2025.', hi: 'किसी मान्यता प्राप्त भारतीय विश्वविद्यालय या संस्थान से किसी भी विषय में स्नातक, जिसका परिणाम 01.08.2025 या उससे पहले आया हो।' },
      ref: { en: '2025 notice, educational qualification', hi: '2025 की विज्ञप्ति, शैक्षिक योग्यता' },
      url: notice,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: 'Objective test of 120 questions for 300 marks: Reasoning Ability 90, General Knowledge and Current Affairs 60, Data Analysis and Interpretation 90, Insurance and Financial Market Awareness 60. Also an English descriptive paper (letter and essay, 25 marks, 30 minutes) that is qualifying only. No negative marks.', hi: '120 प्रश्नों की 300 अंक की वस्तुनिष्ठ परीक्षा: तर्कशक्ति 90, सामान्य ज्ञान और करंट अफ़ेयर्स 60, डेटा विश्लेषण और व्याख्या 90, बीमा और वित्तीय बाज़ार जागरूकता 60। साथ में अंग्रेज़ी का वर्णनात्मक पेपर (पत्र और निबंध, 25 अंक, 30 मिनट), जिसमें सिर्फ़ पास होना है। कोई नेगेटिव अंक नहीं।' },
      ref: { en: '2025 notice, section 9 (Phase II)', hi: '2025 की विज्ञप्ति, खंड 9 (चरण II)' },
      url: notice,
    },
    {
      label: { en: 'Interview and final list', hi: 'इंटरव्यू और अंतिम सूची' },
      value: { en: 'Interview of 60 marks (qualifying mark 30, or 27 for SC/ST/PwBD). The final list adds main exam and interview marks; prelims marks are not added. A medical exam follows.', hi: '60 अंक का इंटरव्यू (पास अंक 30, SC/ST/PwBD के लिए 27)। अंतिम सूची में मुख्य परीक्षा और इंटरव्यू के अंक जुड़ते हैं; प्रारंभिक परीक्षा के अंक नहीं जुड़ते। इसके बाद मेडिकल जाँच होती है।' },
      ref: { en: '2025 notice, selection procedure', hi: '2025 की विज्ञप्ति, चयन प्रक्रिया' },
      url: notice,
    },
    {
      label: { en: 'Results and notices', hi: 'परिणाम और सूचनाएँ' },
      value: { en: 'Prelims and main results, cut-off marks and later notices for this round are on LIC\'s recruitment page (last updated 24.08.2026). No newer AAO notice was listed there when we checked.', hi: 'इस भर्ती के प्रारंभिक और मुख्य परिणाम, कट-ऑफ़ अंक और बाद की सूचनाएँ LIC के भर्ती पेज पर हैं (आख़िरी अपडेट 24.08.2026)। जाँच के समय वहाँ AAO की कोई नई विज्ञप्ति नहीं थी।' },
      ref: { en: 'LIC recruitment page for AAO 2025', hi: 'AAO 2025 का LIC भर्ती पेज' },
      url: page,
    },
  ],
  pay: [
    {
      label: { en: 'AAO (2025 notice)', hi: 'AAO (2025 की विज्ञप्ति)' },
      value: { en: 'Basic pay ₹88,635 a month in the scale 88635-4385(14)-150025-4750(4)-169025; total pay at the start about ₹1,26,000 a month in an "A" class city.', hi: 'मूल वेतन ₹88,635 प्रति माह, वेतनमान 88635-4385(14)-150025-4750(4)-169025; "A" श्रेणी शहर में शुरुआत में कुल वेतन लगभग ₹1,26,000 प्रति माह।' },
      ref: { en: '2025 notice, pay', hi: '2025 की विज्ञप्ति, वेतन' },
      url: notice,
    },
  ],
  intro: {
    en: [
      'LIC AAO (Generalist) is the Life Insurance Corporation of India exam for Assistant Administrative Officers. The preliminary exam has 100 questions in one hour: Reasoning Ability 35, Quantitative Aptitude 35 and English Language 30, each with 20 minutes.',
      'English is qualifying only, so the ranking is out of 70 marks. There is no negative marking in the 2025 notice, and you must clear each section separately.',
    ],
    hi: [
      'LIC AAO (जनरलिस्ट) भारतीय जीवन बीमा निगम में सहायक प्रशासनिक अधिकारी की भर्ती परीक्षा है। प्रारंभिक परीक्षा में एक घंटे में 100 प्रश्न होते हैं: तर्कशक्ति 35, संख्यात्मक अभियोग्यता 35 और अंग्रेज़ी भाषा 30, हर भाग के लिए 20 मिनट।',
      'अंग्रेज़ी में सिर्फ़ पास होना है, इसलिए रैंकिंग 70 अंकों में से होती है। 2025 की विज्ञप्ति में नेगेटिव मार्किंग नहीं है, और हर भाग अलग से पास करना होता है।',
    ],
  },
  prepTips: {
    en: [
      'With no negative marking in the 2025 notice, answer every question before time runs out.',
      'Reasoning and maths decide your prelims rank: practise 35 questions in 20 minutes for each.',
      'Do not ignore English: its marks are not counted, but failing it ends your chance.',
      'For the main exam, read about insurance and financial markets early; it is a full section.',
    ],
    hi: [
      '2025 की विज्ञप्ति में नेगेटिव मार्किंग नहीं है, इसलिए समय खत्म होने से पहले हर प्रश्न का उत्तर दें।',
      'प्रारंभिक परीक्षा की रैंक रीज़निंग और गणित से बनती है: दोनों में 20 मिनट में 35 प्रश्न का अभ्यास करें।',
      'अंग्रेज़ी को न छोड़ें: इसके अंक नहीं गिने जाते, पर इसमें फ़ेल होने पर आगे नहीं जा सकते।',
      'मुख्य परीक्षा के लिए बीमा और वित्तीय बाज़ार के बारे में जल्दी पढ़ना शुरू करें; यह पूरा भाग है।',
    ],
  },
};
