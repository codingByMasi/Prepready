// Exam pack: RRB Paramedical Categories computer based test, from the official CEN 03/2025 notice (Hindi copy).
const cen = 'https://rrbahmedabad.gov.in/wp-content/uploads/2025/08/Final-CEN-03_2025-Hindi.pdf';
const post = (en, hi, value, valueHi) => ({ label: { en, hi }, value: { en: value, hi: valueHi }, ref: { en: 'CEN 03/2025, first table and para 5.1', hi: 'CEN 03/2025, पहली तालिका और पैरा 5.1' }, url: cen });

export default {
  id: 'rrb-paramedical',
  country: 'in',
  group: 'railway',
  setsFrom: ['rrb-group-d', 'rrb-ntpc'],
  name: { en: 'RRB Paramedical', hi: 'RRB पैरामेडिकल' },
  fullName: { en: 'RRB Paramedical Categories (nursing, pharmacist, lab and other posts), computer based test', hi: 'RRB पैरामेडिकल श्रेणियाँ (नर्सिंग, फार्मासिस्ट, लैब और अन्य पद), कंप्यूटर आधारित टेस्ट' },
  // 70 of the 100 questions test the post's own professional subject, which this site has no practice for, so there is no mock test.
  mock: false,
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  sections: [
    // No practice bank fits this section (nursing, pharmacy, lab work and so on); science is the nearest label.
    { subject: 'science', name: { en: 'Professional Ability', hi: 'व्यावसायिक क्षमता' }, questions: 70 },
    { subject: 'awareness', name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 10 },
    { subject: 'maths', bank: ['maths', 'reasoning'], name: { en: 'General Arithmetic, General Intelligence and Reasoning', hi: 'सामान्य अंकगणित, सामान्य बुद्धि और तर्क' }, questions: 10 },
    { subject: 'science', name: { en: 'General Science', hi: 'सामान्य विज्ञान' }, questions: 10 },
  ],
  source: { name: 'Railway Recruitment Boards, CEN 03/2025 (Paramedical Categories), para 13.0 (Hindi notice on rrbahmedabad.gov.in)', url: cen },
  official: { name: { en: 'Railway Recruitment Board Chandigarh, rrbcdg.gov.in (or your regional RRB website)', hi: 'रेलवे भर्ती बोर्ड चंडीगढ़, rrbcdg.gov.in (या आपके क्षेत्र की RRB वेबसाइट)' }, url: 'https://www.rrbcdg.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'CBT (2025 notice)', hi: 'CBT (2025 की सूचना)' },
      value: { en: '100 questions, 100 marks, 90 minutes, 1/3 mark cut for each wrong answer: Professional Ability 70, General Awareness 10, General Arithmetic, General Intelligence and Reasoning 10, General Science 10.', hi: '100 प्रश्न, 100 अंक, 90 मिनट, हर गलत उत्तर पर 1/3 अंक कटता है: व्यावसायिक क्षमता 70, सामान्य जागरूकता 10, सामान्य अंकगणित, सामान्य बुद्धि और तर्क 10, सामान्य विज्ञान 10।' },
      ref: { en: 'CEN 03/2025, para 13.0', hi: 'CEN 03/2025, पैरा 13.0' },
      url: cen,
    },
    {
      label: { en: 'Minimum marks to qualify', hi: 'पास होने के न्यूनतम अंक' },
      value: { en: 'UR and EWS 40%, OBC and SC 30%, ST 25%.', hi: 'UR और EWS 40%, OBC और SC 30%, ST 25%।' },
      ref: { en: 'CEN 03/2025, para 13.0', hi: 'CEN 03/2025, पैरा 13.0' },
      url: cen,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'One computer based test, then document verification and a medical examination. Selection is on CBT merit.', hi: 'एक कंप्यूटर आधारित टेस्ट, फिर दस्तावेज़ सत्यापन और चिकित्सा परीक्षा। चयन CBT की मेरिट से होता है।' },
      ref: { en: 'CEN 03/2025, para 13.0', hi: 'CEN 03/2025, पैरा 13.0' },
      url: cen,
    },
    {
      label: { en: 'Professional Ability syllabus', hi: 'व्यावसायिक क्षमता का पाठ्यक्रम' },
      value: { en: 'Each post has its own syllabus, at the level of the qualification the post asks for. It is in Annexure C of the notice.', hi: 'हर पद का अपना पाठ्यक्रम है, उस पद की माँगी गई योग्यता के स्तर का। यह सूचना के अनुलग्नक C में है।' },
      ref: { en: 'CEN 03/2025, para 13.0 and Annexure C', hi: 'CEN 03/2025, पैरा 13.0 और अनुलग्नक C' },
      url: cen,
    },
    {
      label: { en: 'Vacancies and dates (2025 notice)', hi: 'रिक्तियाँ और तारीख़ें (2025 की सूचना)' },
      value: { en: '434 posts across all RRBs. Online applications were open from 09.08.2025 to 08.09.2025. Ages are counted on 01.01.2026.', hi: 'सभी RRB में कुल 434 पद। ऑनलाइन आवेदन 09.08.2025 से 08.09.2025 तक खुले थे। आयु 01.01.2026 को गिनी जाती है।' },
      ref: { en: 'CEN 03/2025, para 2.0 and important dates', hi: 'CEN 03/2025, पैरा 2.0 और महत्वपूर्ण तारीख़ें' },
      url: cen,
    },
  ],
  pay: [
    post('Nursing Superintendent', 'नर्सिंग अधीक्षक', 'Level 7, initial pay Rs 44,900; 272 posts; age 20 to 40.', 'लेवल 7, प्रारंभिक वेतन ₹44,900; 272 पद; आयु 20 से 40 वर्ष।'),
    post('Dialysis Technician', 'डायलिसिस तकनीशियन', 'Level 6, initial pay Rs 35,400; 4 posts; age 20 to 33.', 'लेवल 6, प्रारंभिक वेतन ₹35,400; 4 पद; आयु 20 से 33 वर्ष।'),
    post('Health and Malaria Inspector Grade II', 'स्वास्थ्य एवं मलेरिया निरीक्षक ग्रेड II', 'Level 6, initial pay Rs 35,400; 33 posts; age 18 to 33.', 'लेवल 6, प्रारंभिक वेतन ₹35,400; 33 पद; आयु 18 से 33 वर्ष।'),
    post('Pharmacist (Entry Grade)', 'फार्मासिस्ट (एंट्री ग्रेड)', 'Level 5, initial pay Rs 29,200; 105 posts; age 20 to 35.', 'लेवल 5, प्रारंभिक वेतन ₹29,200; 105 पद; आयु 20 से 35 वर्ष।'),
    post('Radiographer X-Ray Technician', 'रेडियोग्राफर एक्स-रे तकनीशियन', 'Level 5, initial pay Rs 29,200; 4 posts; age 19 to 33.', 'लेवल 5, प्रारंभिक वेतन ₹29,200; 4 पद; आयु 19 से 33 वर्ष।'),
    post('ECG Technician', 'ईसीजी तकनीशियन', 'Level 4, initial pay Rs 25,500; 4 posts; age 18 to 33.', 'लेवल 4, प्रारंभिक वेतन ₹25,500; 4 पद; आयु 18 से 33 वर्ष।'),
    post('Laboratory Assistant Grade II', 'लेबोरेटरी सहायक ग्रेड II', 'Level 3, initial pay Rs 21,700; 12 posts; age 18 to 33.', 'लेवल 3, प्रारंभिक वेतन ₹21,700; 12 पद; आयु 18 से 33 वर्ष।'),
  ],
  intro: {
    en: [
      'RRB Paramedical fills railway health posts such as Nursing Superintendent, Pharmacist, Health and Malaria Inspector, Dialysis, ECG and X-ray technicians and Laboratory Assistant. The 2025 notice (CEN 03/2025) was for 434 posts, from Pay Level 3 to Level 7.',
      'There is one computer based test of 100 questions in 90 minutes. 70 questions test your own professional subject; the other 30 are General Awareness, Arithmetic and Reasoning, and General Science, 10 each. A wrong answer costs 1/3 mark.',
    ],
    hi: [
      'RRB पैरामेडिकल से रेलवे के स्वास्थ्य पद भरे जाते हैं, जैसे नर्सिंग अधीक्षक, फार्मासिस्ट, स्वास्थ्य एवं मलेरिया निरीक्षक, डायलिसिस, ईसीजी और एक्स-रे तकनीशियन और लेबोरेटरी सहायक। 2025 की सूचना (CEN 03/2025) पे लेवल 3 से लेवल 7 तक के 434 पदों के लिए थी।',
      'इसमें 90 मिनट में 100 प्रश्नों का एक कंप्यूटर आधारित टेस्ट होता है। 70 प्रश्न आपके अपने व्यावसायिक विषय के होते हैं; बाकी 30 सामान्य जागरूकता, अंकगणित और रीज़निंग, और सामान्य विज्ञान के, हर एक के 10। गलत उत्तर पर 1/3 अंक कटता है।',
    ],
  },
  prepTips: {
    en: [
      'Professional Ability is 70 of the 100 marks: give most of your time to your own course subjects, using the post syllabus in Annexure C.',
      'Use the practice sets here for the other 30 questions: arithmetic, reasoning, general science and general awareness.',
      'A wrong answer costs 1/3 mark, so skip a question you cannot narrow down.',
    ],
    hi: [
      'व्यावसायिक क्षमता 100 में से 70 अंक की है: अनुलग्नक C के पद वाले पाठ्यक्रम से अपने कोर्स के विषयों को सबसे ज़्यादा समय दें।',
      'बाकी 30 प्रश्नों के लिए यहाँ के अभ्यास सेट करें: अंकगणित, रीज़निंग, सामान्य विज्ञान और सामान्य जागरूकता।',
      'गलत उत्तर पर 1/3 अंक कटता है, इसलिए जिस प्रश्न में विकल्प कम न कर पाएँ उसे छोड़ दें।',
    ],
  },
};
