// Exam pack: RBI Officers in Grade 'A' (DR)(OP)(General), CSG cadre, Panel Year 2026: the objective Paper I of the online exam.
const page = 'https://opportunities.rbi.org.in/Scripts/bs_viewcontent.aspx?Id=5241';
const scheme = 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DARODR04122026_AP2.pdf';

export default {
  id: 'rbi-grade-a',
  country: 'in',
  group: 'banking',
  name: { en: 'RBI Grade A', hi: 'RBI ग्रेड A' },
  fullName: { en: 'Reserve Bank of India, Officers in Grade \'A\' (DR)(OP)(General) in CSG cadre, Paper I', hi: 'भारतीय रिज़र्व बैंक, CSG संवर्ग में ग्रेड \'ए\' (सीधी भर्ती)(OP)(सामान्य) अधिकारी, प्रश्नपत्र I' },
  minutes: 135,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: 'one third (1/3) of the marks of that question', hi: 'उस प्रश्न के अंकों का एक-तिहाई (1/3)' } },
  sections: [
    { subject: 'reasoning', name: { en: 'Reasoning (45 minutes)', hi: 'तर्कशक्ति (Reasoning) (45 मिनट)' }, questions: 50 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude, including Data Interpretation (45 minutes)', hi: 'संख्यात्मक अभियोग्यता, डेटा इंटरप्रिटेशन सहित (45 मिनट)' }, questions: 50 },
    { subject: 'english', name: { en: 'English Language (15 minutes)', hi: 'अंग्रेज़ी भाषा (15 मिनट)' }, questions: 20 },
    { subject: 'awareness', name: { en: 'General Awareness (30 minutes)', hi: 'सामान्य जागरूकता (30 मिनट)' }, questions: 50 },
  ],
  // General Awareness in RBI officer exams is about current affairs, the economy and banking, which our general awareness sets do not cover, so there is no mock test.
  mock: false,
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'RBI, Grade \'A\' (DR)(OP)(General) CSG cadre, Panel Year 2026, Appendix II (scheme of selection)', url: scheme },
  official: { name: { en: 'Reserve Bank of India, rbi.org.in', hi: 'भारतीय रिज़र्व बैंक, rbi.org.in' }, url: 'https://www.rbi.org.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice read', hi: 'पढ़ी गई विज्ञप्ति' },
      value: { en: 'Advertisement RBISB/DA/03/2026-27 of 04.12.2026, Panel Year 2026: 40 posts. Online registration 04.12.2026 to 24.12.2026; online exam on 18.01.2027.', hi: 'विज्ञापन RBISB/DA/03/2026-27, 04.12.2026, पैनल वर्ष 2026: 40 पद। ऑनलाइन पंजीकरण 04.12.2026 से 24.12.2026; ऑनलाइन परीक्षा 18.01.2027 को।' },
      ref: { en: 'RBI opportunities page for this advertisement', hi: 'इस विज्ञापन का RBI opportunities पेज' },
      url: page,
    },
    {
      label: { en: 'Age (Panel Year 2026)', hi: 'आयु (पैनल वर्ष 2026)' },
      value: { en: '21 to 28 years on 01.12.2026 (born 02.12.1998 to 01.12.2005).', hi: '01.12.2026 को 21 से 28 वर्ष (जन्म 02.12.1998 से 01.12.2005)।' },
      ref: { en: 'Panel Year 2026 advertisement, age', hi: 'पैनल वर्ष 2026 विज्ञापन, आयु' },
      url: page,
    },
    {
      label: { en: 'Education and attempts', hi: 'शिक्षा और प्रयास' },
      value: { en: 'Graduation in any discipline with at least 55% marks (45% for SC/ST/PwBD), or a postgraduate degree with a pass. General and EWS candidates get at most 6 attempts.', hi: 'किसी भी विषय में कम से कम 55% अंकों के साथ स्नातक (SC/ST/PwBD के लिए 45%), या स्नातकोत्तर डिग्री (पास)। सामान्य और EWS उम्मीदवारों को अधिकतम 6 प्रयास।' },
      ref: { en: 'Panel Year 2026 advertisement, educational qualification and attempts', hi: 'पैनल वर्ष 2026 विज्ञापन, शैक्षिक योग्यता और प्रयास' },
      url: page,
    },
    {
      label: { en: 'Online exam', hi: 'ऑनलाइन परीक्षा' },
      value: { en: 'Paper I (objective): Reasoning 50 questions (50 marks, 45 minutes), Quantitative Aptitude including Data Interpretation 50 (50 marks, 45 minutes), English Language 20 (20 marks, 15 minutes), General Awareness 50 (50 marks, 30 minutes). Paper II (descriptive English): 2 essays of 10 marks and a précis of 10 marks, 30 marks in 45 minutes. In all 173 questions, 200 marks, 180 minutes.', hi: 'प्रश्नपत्र I (वस्तुनिष्ठ): तर्कशक्ति 50 प्रश्न (50 अंक, 45 मिनट), डेटा इंटरप्रिटेशन सहित संख्यात्मक अभियोग्यता 50 (50 अंक, 45 मिनट), अंग्रेज़ी भाषा 20 (20 अंक, 15 मिनट), सामान्य जागरूकता 50 (50 अंक, 30 मिनट)। प्रश्नपत्र II (वर्णनात्मक अंग्रेज़ी): 10-10 अंक के 2 निबंध और 10 अंक का सार लेखन, 45 मिनट में 30 अंक। कुल 173 प्रश्न, 200 अंक, 180 मिनट।' },
      ref: { en: 'Appendix II, scheme of selection', hi: 'परिशिष्ट II, चयन योजना' },
      url: scheme,
    },
    {
      label: { en: 'Negative marking', hi: 'नेगेटिव मार्किंग' },
      value: { en: 'In Paper I, one third of the marks of a question is cut for each wrong answer.', hi: 'प्रश्नपत्र I में हर गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई कटता है।' },
      ref: { en: 'Appendix II, scheme of selection', hi: 'परिशिष्ट II, चयन योजना' },
      url: scheme,
    },
    {
      label: { en: 'Personal interaction and final list', hi: 'व्यक्तिगत बातचीत और अंतिम सूची' },
      value: { en: 'Group activities (20 marks) and an interview (20 marks). The final total is out of 240 marks.', hi: 'समूह गतिविधियाँ (20 अंक) और इंटरव्यू (20 अंक)। अंतिम कुल 240 अंकों में से होता है।' },
      ref: { en: 'Appendix II, scheme of selection', hi: 'परिशिष्ट II, चयन योजना' },
      url: scheme,
    },
  ],
  notConfirmed: {
    en: [
      'Pay and allowances, and the age relaxation for each category: not recorded from the advertisement for this guide.',
    ],
    hi: [
      'वेतन और भत्ते, और हर वर्ग के लिए आयु में छूट: इस गाइड के लिए विज्ञापन से दर्ज नहीं किए गए।',
    ],
  },
  intro: {
    en: [
      'RBI Grade A is the Reserve Bank of India exam for officers in Grade \'A\'. The Panel Year 2026 advertisement (04.12.2026) has 40 posts, with the online exam on 18 January 2027.',
      'The online exam has two papers. Paper I is objective: Reasoning 50, Quantitative Aptitude 50, English Language 20 and General Awareness 50 questions, one mark each, in 135 minutes; a wrong answer costs one third of the mark. Paper II is a descriptive English paper. Group activities and an interview follow.',
    ],
    hi: [
      'RBI ग्रेड A भारतीय रिज़र्व बैंक में ग्रेड \'ए\' अधिकारी की परीक्षा है। पैनल वर्ष 2026 के विज्ञापन (04.12.2026) में 40 पद हैं और ऑनलाइन परीक्षा 18 जनवरी 2027 को है।',
      'ऑनलाइन परीक्षा में दो प्रश्नपत्र हैं। प्रश्नपत्र I वस्तुनिष्ठ है: तर्कशक्ति 50, संख्यात्मक अभियोग्यता 50, अंग्रेज़ी भाषा 20 और सामान्य जागरूकता 50 प्रश्न, हर एक 1 अंक का, 135 मिनट में; गलत उत्तर पर अंक का एक-तिहाई कटता है। प्रश्नपत्र II अंग्रेज़ी का वर्णनात्मक पेपर है। इसके बाद समूह गतिविधियाँ और इंटरव्यू होते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Each test has its own time: practise reasoning and maths sets of 50 questions with a 45 minute timer.',
      'A wrong answer costs one third of the mark, so answer only when you can rule out most options.',
      'For General Awareness, read current affairs, economy and banking news every day.',
      'Write two short essays and one précis each week for Paper II.',
    ],
    hi: [
      'हर भाग का अपना समय है: रीज़निंग और गणित के 50 प्रश्नों के सेट 45 मिनट के टाइमर से करें।',
      'गलत उत्तर पर अंक का एक-तिहाई कटता है, इसलिए तभी उत्तर दें जब ज़्यादातर विकल्प हटा सकें।',
      'सामान्य जागरूकता के लिए रोज़ करंट अफ़ेयर्स, अर्थव्यवस्था और बैंकिंग की ख़बरें पढ़ें।',
      'प्रश्नपत्र II के लिए हर हफ़्ते दो छोटे निबंध और एक सार लेखन लिखें।',
    ],
  },
};
