// Exam pack: HTET (Haryana Teacher Eligibility Test) by BSEH, Level 1 (PRT) shown as sections, Levels 2 and 3 in facts, from the 2024 bulletin.
const bulletin = 'https://bseh.org.in/uploads/files/3d7b5cf7d6d3c91133a80e9ef3fbfae9.pdf';

export default {
  id: 'htet',
  country: 'in',
  group: 'state',
  state: 'haryana',
  name: { en: 'HTET', hi: 'HTET' },
  fullName: { en: 'Haryana Teacher Eligibility Test (HTET) by the Board of School Education Haryana, Level 1 (PRT), Level 2 (TGT) and Level 3 (PGT)', hi: 'हरियाणा अध्यापक पात्रता परीक्षा (HTET), हरियाणा विद्यालय शिक्षा बोर्ड द्वारा, लेवल 1 (PRT), लेवल 2 (TGT) और लेवल 3 (PGT)' },
  // The pattern is confirmed, but Child Development and Pedagogy and Environmental Studies have no practice bank, so there is no mock test.
  mock: false,
  minutes: 150,
  marksPerQuestion: 1,
  negative: { value: 0, label: { en: 'no negative marking', hi: 'कोई नेगेटिव मार्किंग नहीं' } },
  // Level 1 (PRT) is shown here. Levels 2 and 3 are described in the facts.
  sections: [
    { subject: 'pedagogy', name: { en: 'Child Development and Pedagogy', hi: 'बाल विकास एवं शिक्षाशास्त्र' }, questions: 30 },
    { subject: 'hindi', name: { en: 'Languages: Hindi', hi: 'भाषाएँ: हिंदी' }, questions: 15 },
    { subject: 'english', name: { en: 'Languages: English', hi: 'भाषाएँ: अंग्रेज़ी' }, questions: 15 },
    { subject: 'maths', name: { en: 'General Studies: Quantitative Aptitude', hi: 'सामान्य अध्ययन: मात्रात्मक योग्यता' }, questions: 10 },
    { subject: 'reasoning', name: { en: 'General Studies: Reasoning', hi: 'सामान्य अध्ययन: तर्कशक्ति' }, questions: 10 },
    { subject: 'awareness', name: { en: 'General Studies: Haryana GK and Awareness', hi: 'सामान्य अध्ययन: हरियाणा सामान्य ज्ञान और जागरूकता' }, questions: 10 },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 30 },
    { subject: 'evs', name: { en: 'Environmental Studies', hi: 'पर्यावरण अध्ययन' }, questions: 30 },
  ],
  // Haryana GK, Hindi, English, maths and reasoning sets from these exams help with the general parts.
  setsFrom: ['haryana-cet-group-c', 'ssc-gd'],
  source: { name: 'BSEH, HTET 2024 information bulletin and scheme of examination, section 6', url: bulletin },
  official: { name: { en: 'Board of School Education Haryana, bseh.org.in', hi: 'हरियाणा विद्यालय शिक्षा बोर्ड, bseh.org.in' }, url: 'https://bseh.org.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Levels', hi: 'लेवल' },
      value: { en: 'Level 1 is for PRT (classes I to V), Level 2 for TGT (classes VI to VIII) and Level 3 for PGT. You can apply for one, two or all three levels.', hi: 'लेवल 1 PRT (कक्षा I से V) के लिए, लेवल 2 TGT (कक्षा VI से VIII) के लिए और लेवल 3 PGT के लिए है। आप एक, दो या तीनों लेवल के लिए आवेदन कर सकते हैं।' },
      ref: { en: '2024 bulletin, sections 5 and 6 and fee table', hi: '2024 बुलेटिन, खंड 5 और 6 और शुल्क तालिका' },
      url: bulletin,
    },
    {
      label: { en: 'Each level', hi: 'हर लेवल' },
      value: { en: 'One paper of 150 multiple-choice questions, 1 mark each, 150 marks, 150 minutes. There is no negative marking.', hi: '150 बहुविकल्पीय प्रश्नों का एक पेपर, हर प्रश्न 1 अंक, कुल 150 अंक, 150 मिनट। कोई नेगेटिव मार्किंग नहीं है।' },
      ref: { en: '2024 bulletin, sections 6 and 7', hi: '2024 बुलेटिन, खंड 6 और 7' },
      url: bulletin,
    },
    {
      label: { en: 'Level 2 (TGT) and Level 3 (PGT)', hi: 'लेवल 2 (TGT) और लेवल 3 (PGT)' },
      value: { en: 'Child Development and Pedagogy 30, Languages 30 (Hindi 15, English 15), General Studies 30 (Quantitative Aptitude 10, Reasoning 10, Haryana GK and Awareness 10) and the subject you opt for 60.', hi: 'बाल विकास एवं शिक्षाशास्त्र 30, भाषाएँ 30 (हिंदी 15, अंग्रेज़ी 15), सामान्य अध्ययन 30 (मात्रात्मक योग्यता 10, तर्कशक्ति 10, हरियाणा सामान्य ज्ञान और जागरूकता 10) और आपका चुना हुआ विषय 60।' },
      ref: { en: '2024 bulletin, sections 6.2 and 6.3', hi: '2024 बुलेटिन, खंड 6.2 और 6.3' },
      url: bulletin,
    },
    {
      label: { en: 'Pass marks', hi: 'पास होने के अंक' },
      value: { en: '60% (90 marks). SC and Differently Abled (PH) candidates of Haryana domicile: 55% (82 marks). SC and PH candidates of other states: 60%.', hi: '60% (90 अंक)। हरियाणा के मूल निवासी SC और दिव्यांग (PH) उम्मीदवार: 55% (82 अंक)। दूसरे राज्यों के SC और PH उम्मीदवार: 60%।' },
      ref: { en: '2024 bulletin, sections 6.1 to 6.3', hi: '2024 बुलेटिन, खंड 6.1 से 6.3' },
      url: bulletin,
    },
    {
      label: { en: 'Certificate validity', hi: 'प्रमाणपत्र की वैधता' },
      value: { en: 'Valid for life for all levels. There is no limit on the number of attempts.', hi: 'सभी लेवल के लिए आजीवन मान्य। प्रयासों की संख्या पर कोई रोक नहीं।' },
      ref: { en: '2024 bulletin, section 9', hi: '2024 बुलेटिन, खंड 9' },
      url: bulletin,
    },
    {
      label: { en: 'Eligibility (main routes)', hi: 'पात्रता (मुख्य रास्ते)' },
      value: { en: 'PRT: Senior Secondary with at least 50% plus a 2-year Diploma in Elementary Education, a 4-year B.El.Ed or a 2-year D.Ed (Special Education), or graduation with a 2-year D.El.Ed. TGT: graduation with at least 50% plus B.Ed or D.El.Ed, or a 4-year B.El.Ed or integrated course, with subject conditions. PGT: postgraduation in the subject with at least 50% plus B.Ed. The bulletin lists other routes and conditions.', hi: 'PRT: कम से कम 50% के साथ सीनियर सेकेंडरी और 2 वर्ष का प्रारंभिक शिक्षा डिप्लोमा, 4 वर्ष का B.El.Ed या 2 वर्ष का D.Ed (विशेष शिक्षा), या 2 वर्ष के D.El.Ed के साथ स्नातक। TGT: कम से कम 50% के साथ स्नातक और B.Ed या D.El.Ed, या 4 वर्ष का B.El.Ed या एकीकृत कोर्स, विषय की शर्तों के साथ। PGT: कम से कम 50% के साथ संबंधित विषय में स्नातकोत्तर और B.Ed। बुलेटिन में दूसरे रास्ते और शर्तें भी दी गई हैं।' },
      ref: { en: '2024 bulletin, sections 5 and 5.1', hi: '2024 बुलेटिन, खंड 5 और 5.1' },
      url: bulletin,
    },
    {
      label: { en: 'Fee (2024 bulletin)', hi: 'शुल्क (2024 बुलेटिन)' },
      value: { en: 'One level Rs 1000, two levels Rs 1800, three levels Rs 2400. SC and PH candidates of Haryana domicile: Rs 500, Rs 900 and Rs 1200.', hi: 'एक लेवल ₹1000, दो लेवल ₹1800, तीन लेवल ₹2400। हरियाणा के मूल निवासी SC और PH उम्मीदवार: ₹500, ₹900 और ₹1200।' },
      ref: { en: '2024 bulletin, fee table on the front page', hi: '2024 बुलेटिन, पहले पेज की शुल्क तालिका' },
      url: bulletin,
    },
    {
      label: { en: 'Hindi for a teaching job', hi: 'शिक्षक नौकरी के लिए हिंदी' },
      value: { en: 'Hindi or Sanskrit in Matric, or Hindi as a subject in Senior Secondary, graduation or postgraduation, is needed when you apply for a teaching post, not to sit HTET.', hi: 'मैट्रिक में हिंदी या संस्कृत, या सीनियर सेकेंडरी, स्नातक या स्नातकोत्तर में हिंदी एक विषय के रूप में, शिक्षक पद के लिए आवेदन करते समय चाहिए, HTET देने के लिए नहीं।' },
      ref: { en: '2024 bulletin, section 6, note 4', hi: '2024 बुलेटिन, खंड 6, नोट 4' },
      url: bulletin,
    },
    {
      label: { en: '2024 cycle dates', hi: '2024 चक्र की तारीख़ें' },
      value: { en: 'Online applications were open from 04-11-2024 to 14-11-2024. The exam date was to be shown on the admit card.', hi: 'ऑनलाइन आवेदन 04-11-2024 से 14-11-2024 तक खुले थे। परीक्षा की तारीख़ प्रवेश पत्र पर दी जानी थी।' },
      ref: { en: '2024 bulletin, front page and section 12', hi: '2024 बुलेटिन, पहला पेज और खंड 12' },
      url: bulletin,
    },
  ],
  notConfirmed: {
    en: [
      'Whether BSEH has published a newer HTET bulletin (2025 or 2026): the board website showed an "under maintenance" page when we checked.',
      'The detailed syllabus for each subject: we have not added it here.',
    ],
    hi: [
      'क्या BSEH ने HTET का नया बुलेटिन (2025 या 2026) जारी किया है: जाँच के समय बोर्ड की वेबसाइट पर "रखरखाव जारी" वाला पेज दिख रहा था।',
      'हर विषय का विस्तृत पाठ्यक्रम: वह हमने यहाँ नहीं जोड़ा है।',
    ],
  },
  intro: {
    en: [
      'HTET is the Haryana Teacher Eligibility Test, run by the Board of School Education Haryana (BSEH). Level 1 is for primary teachers (PRT), Level 2 for trained graduate teachers (TGT) and Level 3 for post graduate teachers (PGT).',
      'Each level is one paper of 150 one-mark questions in 150 minutes, with no negative marking. You pass with 60%, or 55% for SC and Differently Abled candidates of Haryana, and the certificate is valid for life (2024 bulletin).',
    ],
    hi: [
      'HTET हरियाणा अध्यापक पात्रता परीक्षा है, जिसे हरियाणा विद्यालय शिक्षा बोर्ड (BSEH) कराता है। लेवल 1 प्राथमिक शिक्षक (PRT), लेवल 2 प्रशिक्षित स्नातक शिक्षक (TGT) और लेवल 3 स्नातकोत्तर शिक्षक (PGT) के लिए है।',
      'हर लेवल 150 मिनट में 1-1 अंक के 150 प्रश्नों का एक पेपर है और कोई नेगेटिव मार्किंग नहीं है। पास होने के लिए 60% चाहिए, हरियाणा के SC और दिव्यांग उम्मीदवारों के लिए 55%, और प्रमाणपत्र आजीवन मान्य है (2024 बुलेटिन)।',
    ],
  },
  prepTips: {
    en: [
      'There is no negative marking, so answer every question.',
      'Child Development and Pedagogy is 30 questions at every level: study how children learn and how to teach.',
      'General Studies includes 10 questions on Haryana GK: use the Haryana GK sets on this site.',
      'At Levels 2 and 3, the subject you opt for is 60 of the 150 questions, so give it the most time.',
    ],
    hi: [
      'नेगेटिव मार्किंग नहीं है, इसलिए हर प्रश्न का उत्तर दें।',
      'बाल विकास एवं शिक्षाशास्त्र हर लेवल में 30 प्रश्नों का है: बच्चे कैसे सीखते हैं और कैसे पढ़ाया जाए, यह पढ़ें।',
      'सामान्य अध्ययन में हरियाणा सामान्य ज्ञान के 10 प्रश्न हैं: इस साइट के हरियाणा GK सेट इस्तेमाल करें।',
      'लेवल 2 और 3 में आपका चुना हुआ विषय 150 में से 60 प्रश्नों का है, इसलिए उसे सबसे ज़्यादा समय दें।',
    ],
  },
};
