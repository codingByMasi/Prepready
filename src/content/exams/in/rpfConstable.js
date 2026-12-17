// Exam pack: RPF Constable (Executive) computer based test, from the official CEN RPF 02/2024 notice (Hindi copy).
const cen = 'https://rrbsecunderabad.gov.in/wp-content/uploads/2024/04/Final-notice-Constable-RPF-02-2024_Hindi.pdf';

export default {
  id: 'rpf-constable',
  country: 'in',
  group: 'railway',
  setsFrom: ['rrb-group-d', 'rrb-ntpc'],
  name: { en: 'RPF Constable', hi: 'RPF कांस्टेबल' },
  fullName: { en: 'Railway Protection Force (RPF and RPSF) Constable (Executive), computer based test', hi: 'रेलवे सुरक्षा बल (RPF और RPSF) कांस्टेबल (कार्यकारी), कंप्यूटर आधारित टेस्ट' },
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  // The notice gives marks per subject (35, 35, 50) and 1 mark a question for 120 questions, so these are also the question counts.
  sections: [
    { subject: 'maths', name: { en: 'Arithmetic', hi: 'अंकगणित' }, questions: 35 },
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'जनरल इंटेलिजेंस एंड रीज़निंग' }, questions: 35 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 50 },
  ],
  source: { name: 'Railway Recruitment Boards, CEN RPF 02/2024 (Constable), para 12.1 (Hindi notice on rrbsecunderabad.gov.in)', url: cen },
  official: { name: { en: 'Railway Recruitment Boards, for example RRB Secunderabad, rrbsecunderabad.gov.in', hi: 'रेलवे भर्ती बोर्ड, जैसे RRB सिकंदराबाद, rrbsecunderabad.gov.in' }, url: 'https://rrbsecunderabad.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'CBT (2024 notice)', hi: 'CBT (2024 की सूचना)' },
      value: { en: '120 questions, 1 mark each, 90 minutes, 1/3 mark cut for each wrong answer: Arithmetic 35 marks, General Intelligence and Reasoning 35 marks, General Awareness 50 marks.', hi: '120 प्रश्न, हर प्रश्न 1 अंक, 90 मिनट, हर गलत उत्तर पर 1/3 अंक कटता है: अंकगणित 35 अंक, जनरल इंटेलिजेंस एंड रीज़निंग 35 अंक, सामान्य जागरूकता 50 अंक।' },
      ref: { en: 'CEN RPF 02/2024, para 12.1', hi: 'CEN RPF 02/2024, पैरा 12.1' },
      url: cen,
    },
    {
      label: { en: 'Minimum marks to qualify in the CBT', hi: 'CBT में पास होने के न्यूनतम अंक' },
      value: { en: 'UR, EWS and OBC (NCL) 35%; SC and ST 30%.', hi: 'UR, EWS और OBC (NCL) 35%; SC और ST 30%।' },
      ref: { en: 'CEN RPF 02/2024, para 12.1', hi: 'CEN RPF 02/2024, पैरा 12.1' },
      url: cen,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'CBT, then the physical efficiency test (PET) and physical measurement test (PMT), then document verification, then a medical examination.', hi: 'CBT, फिर शारीरिक दक्षता परीक्षा (PET) और शारीरिक माप परीक्षा (PMT), फिर दस्तावेज़ सत्यापन, फिर चिकित्सा परीक्षा।' },
      ref: { en: 'CEN RPF 02/2024, para 12.0', hi: 'CEN RPF 02/2024, पैरा 12.0' },
      url: cen,
    },
    {
      label: { en: 'Physical efficiency test (PET)', hi: 'शारीरिक दक्षता परीक्षा (PET)' },
      value: { en: 'Men: 1600 m run in 5 min 45 sec, long jump 14 ft, high jump 4 ft. Women: 800 m run in 3 min 40 sec, long jump 9 ft, high jump 3 ft. It is qualifying only.', hi: 'पुरुष: 1600 मीटर दौड़ 5 मिनट 45 सेकंड में, लंबी कूद 14 फ़ीट, ऊँची कूद 4 फ़ीट। महिला: 800 मीटर दौड़ 3 मिनट 40 सेकंड में, लंबी कूद 9 फ़ीट, ऊँची कूद 3 फ़ीट। यह केवल पास करने वाली परीक्षा है।' },
      ref: { en: 'CEN RPF 02/2024, para 12.2', hi: 'CEN RPF 02/2024, पैरा 12.2' },
      url: cen,
    },
    {
      label: { en: 'Height and chest (PMT)', hi: 'लंबाई और सीना (PMT)' },
      value: { en: 'UR, EWS and OBC: men 165 cm, women 157 cm; SC and ST: men 160 cm, women 152 cm. Chest for men only: UR, EWS and OBC 80 cm (85 cm expanded), SC and ST 76.2 cm (81.2 cm expanded).', hi: 'UR, EWS और OBC: पुरुष 165 सेमी, महिला 157 सेमी; SC और ST: पुरुष 160 सेमी, महिला 152 सेमी। सीना केवल पुरुषों का: UR, EWS और OBC 80 सेमी (फुलाकर 85 सेमी), SC और ST 76.2 सेमी (फुलाकर 81.2 सेमी)।' },
      ref: { en: 'CEN RPF 02/2024, para 12.2', hi: 'CEN RPF 02/2024, पैरा 12.2' },
      url: cen,
    },
    {
      label: { en: 'Age and education (2024 notice)', hi: 'आयु और शिक्षा (2024 की सूचना)' },
      value: { en: '18 to 28 years on 01.07.2024 (this already includes a one-time 3 year relaxation), with the usual relaxations for reserved categories. Education: 10th (matriculation) pass.', hi: '01.07.2024 को 18 से 28 वर्ष (इसमें एक बार की 3 वर्ष की छूट पहले से शामिल है), आरक्षित वर्गों को नियम के अनुसार छूट। शिक्षा: 10वीं (मैट्रिक) पास।' },
      ref: { en: 'CEN RPF 02/2024, paras 5.0 and 6.0, Annexure A', hi: 'CEN RPF 02/2024, पैरा 5.0 और 6.0, अनुलग्नक A' },
      url: cen,
    },
    {
      label: { en: 'Vacancies and dates (2024 notice)', hi: 'रिक्तियाँ और तारीख़ें (2024 की सूचना)' },
      value: { en: '4,208 posts across all RRBs. Online applications were open from 15.04.2024 to 14.05.2024.', hi: 'सभी RRB में कुल 4,208 पद। ऑनलाइन आवेदन 15.04.2024 से 14.05.2024 तक खुले थे।' },
      ref: { en: 'CEN RPF 02/2024, Annexure B and important dates', hi: 'CEN RPF 02/2024, अनुलग्नक B और महत्वपूर्ण तारीख़ें' },
      url: cen,
    },
  ],
  pay: [
    {
      label: { en: 'Constable (Executive)', hi: 'कांस्टेबल (कार्यकारी)' },
      value: { en: 'Pay Level 3 (7th CPC), initial pay Rs 21,700. Medical standard B-1.', hi: 'पे लेवल 3 (7वाँ वेतन आयोग), प्रारंभिक वेतन ₹21,700। चिकित्सा मानक B-1।' },
      ref: { en: 'CEN RPF 02/2024, Annexure A', hi: 'CEN RPF 02/2024, अनुलग्नक A' },
      url: cen,
    },
  ],
  syllabus: [
    {
      name: { en: 'Arithmetic', hi: 'अंकगणित' },
      topics: {
        en: ['Number system', 'Whole numbers, decimals and fractions and the relation between numbers', 'Fundamental arithmetical operations', 'Percentages', 'Ratio and proportion', 'Averages', 'Interest', 'Profit and loss', 'Discount', 'Use of tables and graphs', 'Mensuration', 'Time and distance'],
        hi: ['संख्या प्रणाली', 'पूर्ण संख्याएँ, दशमलव और भिन्न और संख्याओं के बीच संबंध', 'मौलिक अंकगणितीय संक्रियाएँ', 'प्रतिशत', 'अनुपात और समानुपात', 'औसत', 'ब्याज', 'लाभ और हानि', 'छूट', 'तालिकाओं और रेखाचित्रों का उपयोग', 'क्षेत्रमिति', 'समय और दूरी'],
      },
    },
    {
      name: { en: 'General Intelligence and Reasoning', hi: 'जनरल इंटेलिजेंस एंड रीज़निंग' },
      topics: {
        en: ['Analogies', 'Similarities and differences', 'Spatial visualisation', 'Spatial orientation', 'Problem solving and analysis', 'Judgement', 'Decision making', 'Visual memory', 'Discriminating observation', 'Relationship concepts', 'Arithmetical reasoning', 'Verbal and figure classification', 'Arithmetical number series', 'Non-verbal series', 'Coding and decoding', 'Statement and conclusion', 'Syllogistic reasoning'],
        hi: ['सादृश्यता (एनालॉजी)', 'समानताएँ और अंतर', 'स्थानिक कल्पना', 'स्थानिक अभिविन्यास', 'समस्या समाधान और विश्लेषण', 'निर्णय', 'निर्णय लेना', 'दृश्य स्मृति', 'भेद करने वाला अवलोकन', 'संबंध अवधारणाएँ', 'अंकगणितीय तर्क', 'शाब्दिक और चित्र वर्गीकरण', 'अंकगणितीय संख्या श्रृंखला', 'अशाब्दिक श्रृंखला', 'कोडिंग और डिकोडिंग', 'कथन और निष्कर्ष', 'न्याय निगमन (सिलोजिस्टिक) तर्क'],
      },
    },
    {
      name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
      topics: {
        en: ['The environment and society around the candidate', 'Current events', 'Indian history', 'Art and culture', 'Geography', 'Economics', 'General polity', 'Indian Constitution', 'Sports', 'General science'],
        hi: ['उम्मीदवार के आसपास का पर्यावरण और समाज', 'सामयिक घटनाएँ', 'भारतीय इतिहास', 'कला और संस्कृति', 'भूगोल', 'अर्थशास्त्र', 'सामान्य राजनीति', 'भारतीय संविधान', 'खेल', 'सामान्य विज्ञान'],
      },
    },
  ],
  syllabusSource: { name: 'Railway Recruitment Boards, CEN RPF 02/2024 (Constable), para 12.1 (Hindi notice)', url: cen },
  intro: {
    en: [
      'RPF Constable is the exam for Constable (Executive) posts in the Railway Protection Force and the Railway Protection Special Force. The Railway Recruitment Boards run it. The last notice, CEN RPF 02/2024, was for 4,208 posts for 10th pass candidates.',
      'The computer based test has 120 questions in 90 minutes: Arithmetic 35, Reasoning 35 and General Awareness 50, with 1/3 mark cut for a wrong answer. Those who pass go on to a running and jumping test and a height and chest check.',
    ],
    hi: [
      'RPF कांस्टेबल रेलवे सुरक्षा बल और रेलवे सुरक्षा विशेष बल में कांस्टेबल (कार्यकारी) पदों की परीक्षा है। इसे रेलवे भर्ती बोर्ड कराते हैं। पिछली सूचना CEN RPF 02/2024, 10वीं पास उम्मीदवारों के लिए 4,208 पदों की थी।',
      'कंप्यूटर आधारित टेस्ट में 90 मिनट में 120 प्रश्न होते हैं: अंकगणित 35, रीज़निंग 35 और सामान्य जागरूकता 50, और गलत उत्तर पर 1/3 अंक कटता है। पास होने वाले उम्मीदवार दौड़ और कूद की परीक्षा और लंबाई और सीने की जाँच में जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'General Awareness is 50 of the 120 questions, the biggest part: read current affairs daily and revise history, geography, polity and general science every week.',
      'You get 45 seconds a question, so practise arithmetic and reasoning sets with a timer.',
      'A wrong answer costs 1/3 mark, so skip a question you cannot narrow down.',
      'Start running early: in the 2024 notice men had to run 1600 m in 5 min 45 sec and women 800 m in 3 min 40 sec.',
    ],
    hi: [
      '120 में से 50 प्रश्न सामान्य जागरूकता के होते हैं, यह सबसे बड़ा हिस्सा है: रोज़ करंट अफ़ेयर्स पढ़ें और हर हफ़्ते इतिहास, भूगोल, राजव्यवस्था और सामान्य विज्ञान दोहराएँ।',
      'हर प्रश्न के लिए 45 सेकंड मिलते हैं, इसलिए अंकगणित और रीज़निंग के सेट टाइमर लगाकर करें।',
      'गलत उत्तर पर 1/3 अंक कटता है, इसलिए जिस प्रश्न में विकल्प कम न कर पाएँ उसे छोड़ दें।',
      'दौड़ की तैयारी जल्दी शुरू करें: 2024 की सूचना में पुरुषों को 1600 मीटर 5 मिनट 45 सेकंड में और महिलाओं को 800 मीटर 3 मिनट 40 सेकंड में दौड़ना था।',
    ],
  },
};
