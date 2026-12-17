// Exam pack: RRB NTPC first stage computer based test (CBT 1).
export default {
  id: 'rrb-ntpc',
  country: 'in',
  group: 'railway',
  name: { en: 'RRB NTPC', hi: 'RRB NTPC' },
  fullName: { en: 'RRB NTPC, first stage (CBT 1)', hi: 'RRB NTPC, पहला चरण (CBT 1)' },
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 40 },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 30 },
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 30 },
  ],
  source: { name: 'SATHEE (IIT Kanpur), RRB NTPC exam pattern; negative marking: Testbook', url: 'https://rrb.iitk.ac.in/sathee-railway-exams/rrb-exams/rrb-ntpc/rrb-details/exam-pattern' },
  official: { name: { en: 'Your regional RRB website, for example rrbahmedabad.gov.in', hi: 'आपके क्षेत्र की RRB वेबसाइट, जैसे rrbahmedabad.gov.in' }, url: 'https://rrbahmedabad.gov.in/' },
  lastChecked: '2026-12-17',
  intro: {
    en: [
      'RRB NTPC fills non-technical railway posts such as clerks, ticket clerks, station masters and goods train managers, for 12th pass and graduate candidates. The first stage (CBT 1) has 100 questions in 90 minutes, with one third of a mark cut for each wrong answer.',
      'Maths and reasoning make up 60 of the 100 questions. The level is a little above Group D, so finish the easy sets first and then move to the harder ones.',
    ],
    hi: [
      'RRB NTPC में रेलवे के नॉन-टेक्निकल पद भरे जाते हैं, जैसे क्लर्क, टिकट क्लर्क, स्टेशन मास्टर और गुड्स ट्रेन मैनेजर, 12वीं पास और स्नातक दोनों के लिए। पहले चरण (CBT 1) में 90 मिनट में 100 प्रश्न होते हैं, और हर गलत उत्तर पर एक-तिहाई अंक कटता है।',
      '100 में से 60 प्रश्न गणित और रीज़निंग के होते हैं। स्तर Group D से थोड़ा ऊपर है, इसलिए पहले आसान सेट पूरे करें, फिर कठिन सेट पर जाएँ।',
    ],
  },
  prepTips: {
    en: [
      'General Awareness is 40 questions: read a short current affairs summary every day and revise static GK (history, geography, polity) weekly.',
      'In maths, master percentage, ratio, average, interest and time-speed-distance first: they come up every year.',
      'Take a full timed practice once a week to build speed for 100 questions in 90 minutes.',
    ],
    hi: [
      'सामान्य जागरूकता के 40 प्रश्न होते हैं: रोज़ करंट अफ़ेयर्स का छोटा सार पढ़ें और हर हफ़्ते स्टैटिक GK (इतिहास, भूगोल, राजव्यवस्था) दोहराएँ।',
      'गणित में पहले प्रतिशत, अनुपात, औसत, ब्याज और समय-चाल-दूरी पक्के करें: ये हर साल आते हैं।',
      '90 मिनट में 100 प्रश्नों की रफ़्तार के लिए हफ़्ते में एक बार पूरा टाइम वाला अभ्यास करें।',
    ],
  },
};
