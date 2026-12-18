// Exam pack: RRB Group D (Level 1 posts), computer based test pattern.
export default {
  id: 'rrb-group-d',
  country: 'in',
  group: 'railway',
  name: { en: 'RRB Group D', hi: 'RRB Group D' },
  fullName: { en: 'RRB Group D (Railway Level 1 posts)', hi: 'RRB Group D (रेलवे लेवल 1 पद)' },
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  sections: [
    { subject: 'science', name: { en: 'General Science', hi: 'सामान्य विज्ञान' }, questions: 25 },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 25 },
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 30 },
    { subject: 'awareness', name: { en: 'General Awareness and Current Affairs', hi: 'सामान्य जागरूकता और करंट अफ़ेयर्स' }, questions: 20 },
  ],
  // Syllabus as listed in para 14.1 of the official notice (the notice says the list is illustrative, not complete). The topic weightage page uses the same lists (a test checks).
  syllabus: [
    {
      name: { en: 'Mathematics', hi: 'गणित' },
      topics: {
        en: ['Number system', 'BODMAS', 'Decimals', 'Fractions', 'LCM and HCF', 'Ratio and proportion', 'Percentages', 'Mensuration', 'Time and work', 'Time and distance', 'Simple and compound interest', 'Profit and loss', 'Algebra', 'Geometry and trigonometry', 'Elementary statistics', 'Square root', 'Age calculations', 'Calendar and clock', 'Pipes and cistern'],
        hi: ['संख्या पद्धति', 'BODMAS', 'दशमलव', 'भिन्न', 'LCM और HCF', 'अनुपात और समानुपात', 'प्रतिशत', 'क्षेत्रमिति', 'समय और कार्य', 'समय और दूरी', 'साधारण और चक्रवृद्धि ब्याज', 'लाभ और हानि', 'बीजगणित', 'ज्यामिति और त्रिकोणमिति', 'प्रारंभिक सांख्यिकी', 'वर्गमूल', 'आयु संबंधी गणना', 'कैलेंडर और घड़ी', 'पाइप और टंकी'],
      },
    },
    {
      name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' },
      topics: {
        en: ['Analogies', 'Alphabetical and number series', 'Coding and decoding', 'Mathematical operations', 'Relationships', 'Syllogism', 'Jumbling', 'Venn diagram', 'Data interpretation and sufficiency', 'Conclusions and decision making', 'Similarities and differences', 'Analytical reasoning', 'Classification', 'Directions', 'Statement, arguments and assumptions'],
        hi: ['सादृश्यता (एनालॉजी)', 'वर्णमाला और संख्या श्रृंखला', 'कोडिंग और डिकोडिंग', 'गणितीय संक्रियाएँ', 'संबंध', 'न्याय निगमन (सिलोजिज़्म)', 'जंबलिंग', 'वेन आरेख', 'आँकड़ों की व्याख्या और पर्याप्तता', 'निष्कर्ष और निर्णय लेना', 'समानताएँ और अंतर', 'विश्लेषणात्मक तर्क', 'वर्गीकरण', 'दिशाएँ', 'कथन, तर्क और पूर्वधारणाएँ'],
      },
    },
    {
      name: { en: 'General Science', hi: 'सामान्य विज्ञान' },
      topics: {
        en: ['Physics, Chemistry and Life Sciences of 10th standard level (CBSE)'],
        hi: ['10वीं कक्षा (CBSE) के स्तर की भौतिकी, रसायन विज्ञान और जीव विज्ञान'],
      },
    },
    {
      name: { en: 'General Awareness and Current Affairs', hi: 'सामान्य जागरूकता और करंट अफ़ेयर्स' },
      topics: {
        en: ['Current affairs in science and technology, sports, culture, personalities, economics, politics and any other subject of importance'],
        hi: ['विज्ञान और प्रौद्योगिकी, खेल, संस्कृति, प्रसिद्ध व्यक्तित्व, अर्थशास्त्र, राजनीति और महत्व के अन्य विषयों पर करंट अफ़ेयर्स'],
      },
    },
  ],
  syllabusSource: { name: 'Railway Recruitment Boards, CEN No. 09/2025 (Level 1), para 14.1', url: 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf' },
  source: { name: 'SATHEE (IIT Kanpur), RRB Group D exam pattern', url: 'https://rrb.iitk.ac.in/sathee-railway-exams/rrb-exams/rrb-group-d/rrb-details/exam-pattern' },
  official: { name: { en: 'Your regional RRB website, for example rrbahmedabad.gov.in', hi: 'आपके क्षेत्र की RRB वेबसाइट, जैसे rrbahmedabad.gov.in' }, url: 'https://rrbahmedabad.gov.in/' },
  lastChecked: '2026-12-18',
  // Where the latest cycle stands, each line from one official notice; the next steps link only to pages on this site (a test checks they exist).
  cycleNow: [
    {
      label: { en: 'CEN 09/2025 computer based test', hi: 'CEN 09/2025 कंप्यूटर आधारित टेस्ट' },
      value: {
        en: 'Held on 3–6, 9–14, 17–21 and 25 August 2026 (16 days), as set in RRB\'s revised schedule. The answer key, result and the list for the physical test (PET) come on your regional RRB website.',
        hi: '3–6, 9–14, 17–21 और 25 अगस्त 2026 को हुआ (16 दिन), RRB के संशोधित कार्यक्रम के अनुसार। उत्तर कुंजी, परिणाम और शारीरिक परीक्षा (PET) की सूची आपके क्षेत्र की RRB वेबसाइट पर आती है।',
      },
      ref: { en: 'RRB revised CBT schedule, 30.07.2026', hi: 'RRB का संशोधित CBT कार्यक्रम, 30.07.2026' },
      url: 'https://rrbahmedabad.gov.in/wp-content/uploads/2026/01/REVISED-TENTATIVE-CBT-SCHEDULE-FOR-CEN-09_2025_Hindi.pdf',
    },
  ],
  nextSteps: [
    { path: 'rrb-group-d/pet/', label: { en: 'Waiting for the PET list? See the physical test (PET) standards, check your 1000 m run time and start training now', hi: 'PET की सूची का इंतज़ार है? शारीरिक परीक्षा (PET) के मानक देखें, अपना 1000 मीटर दौड़ का समय जाँचें और अभी से तैयारी शुरू करें' } },
  ],
  intro: {
    en: [
      'RRB Group D is the railway exam for Level 1 posts such as track maintainer and helper. It is one computer based test of 100 questions in 90 minutes, and a wrong answer costs one third of a mark.',
      'Maths and reasoning together are 55 of the 100 questions, and they are the easiest marks to secure with practice, because the question types repeat every year.',
    ],
    hi: [
      'RRB Group D रेलवे के लेवल 1 पदों (जैसे ट्रैक मेंटेनर और हेल्पर) की परीक्षा है। इसमें 90 मिनट में 100 प्रश्नों का एक कंप्यूटर आधारित टेस्ट होता है, और हर गलत उत्तर पर एक-तिहाई अंक कटता है।',
      '100 में से 55 प्रश्न गणित और रीज़निंग के होते हैं। ये अभ्यास से सबसे पक्के अंक देते हैं, क्योंकि इनके प्रश्नों के प्रकार हर साल दोहराए जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Practise one maths topic and one reasoning topic each day, with a timer: aim for under 50 seconds a question.',
      'Read the solution of every question you get wrong, then redo the set the next day.',
      'Because of negative marking, skip a question if you cannot narrow it down to two options.',
      'Revise class 9 and 10 NCERT science for the General Science section.',
    ],
    hi: [
      'रोज़ गणित का एक और रीज़निंग का एक टॉपिक टाइमर लगाकर हल करें: हर प्रश्न 50 सेकंड से कम में करने की कोशिश करें।',
      'जो प्रश्न गलत हों उनका हल ज़रूर पढ़ें, फिर अगले दिन वही सेट दोबारा करें।',
      'नेगेटिव मार्किंग की वजह से, अगर दो विकल्पों तक भी न पहुँच पाएँ तो प्रश्न छोड़ दें।',
      'सामान्य विज्ञान के लिए कक्षा 9 और 10 की NCERT विज्ञान दोहराएँ।',
    ],
  },
};
