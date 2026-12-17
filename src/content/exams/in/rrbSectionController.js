// Exam pack: RRB Section Controller single stage CBT, from the official CEN 03/2026 notice (guide only).
const cen = 'https://rrbranchi.gov.in/upload/files/pdf/03_04_51pm8da0793f1e5d5a782468721df3738234.pdf';

export default {
  id: 'rrb-section-controller',
  country: 'in',
  group: 'railway',
  setsFrom: ['rrb-group-d', 'rrb-ntpc'],
  name: { en: 'RRB Section Controller', hi: 'RRB सेक्शन कंट्रोलर' },
  fullName: { en: 'RRB Section Controller, computer based test (CBT)', hi: 'RRB सेक्शन कंट्रोलर, कंप्यूटर आधारित टेस्ट (CBT)' },
  // The notice calls its section split only indicative, and the sections mix data analysis and English reading with maths and reasoning, so there is no mock test.
  patternConfirmed: false,
  minutes: 120,
  marksPerQuestion: 1,
  totalQuestions: 100,
  totalMarks: 100,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  sections: [
    { subject: 'maths', name: { en: 'Analytical and Mathematical Capability', hi: 'विश्लेषणात्मक और गणितीय क्षमता' }, questions: 60 },
    { subject: 'reasoning', name: { en: 'Logical Capability', hi: 'तार्किक क्षमता' }, questions: 20 },
    { subject: 'reasoning', name: { en: 'Mental Reasoning', hi: 'मानसिक तर्क' }, questions: 20 },
  ],
  source: { name: 'Railway Recruitment Boards, CEN 03/2026 (Section Controller), para 16.1 (copy on rrbranchi.gov.in)', url: cen },
  official: { name: { en: 'Railway Recruitment Board Chandigarh, rrbcdg.gov.in (or your regional RRB website)', hi: 'रेलवे भर्ती बोर्ड चंडीगढ़, rrbcdg.gov.in (या आपके क्षेत्र की RRB वेबसाइट)' }, url: 'https://www.rrbcdg.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'CBT (2026 notice)', hi: 'CBT (2026 की सूचना)' },
      value: { en: '100 questions, 1 mark each, 120 minutes, 1/3 mark cut for each wrong answer. Indicative split: Analytical and Mathematical Capability 60, Logical Capability 20, Mental Reasoning 20.', hi: '100 प्रश्न, हर प्रश्न 1 अंक, 120 मिनट, हर गलत उत्तर पर 1/3 अंक कटता है। सांकेतिक बँटवारा: विश्लेषणात्मक और गणितीय क्षमता 60, तार्किक क्षमता 20, मानसिक तर्क 20।' },
      ref: { en: 'CEN 03/2026, para 16.1', hi: 'CEN 03/2026, पैरा 16.1' },
      url: cen,
    },
    {
      label: { en: 'Minimum marks to qualify in the CBT', hi: 'CBT में पास होने के न्यूनतम अंक' },
      value: { en: 'UR 40%, EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%.', hi: 'UR 40%, EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%।' },
      ref: { en: 'CEN 03/2026, para 16.1', hi: 'CEN 03/2026, पैरा 16.1' },
      url: cen,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'A single stage CBT, then a Computer Based Aptitude Test (CBAT), then document verification and a medical examination.', hi: 'एक चरण का CBT, फिर कंप्यूटर आधारित अभिक्षमता परीक्षा (CBAT), फिर दस्तावेज़ सत्यापन और चिकित्सा परीक्षा।' },
      ref: { en: 'CEN 03/2026, paras 3.2 and 16', hi: 'CEN 03/2026, पैरा 3.2 और 16' },
      url: cen,
    },
    {
      label: { en: 'CBAT and final merit', hi: 'CBAT और अंतिम मेरिट' },
      value: { en: 'Candidates equal to 8 times the vacancies are called for CBAT. A T-score of at least 42 is needed in each test battery, with no negative marking. Merit for document verification gives the CBT 70% and CBAT 30% weight.', hi: 'रिक्तियों के 8 गुना उम्मीदवार CBAT के लिए बुलाए जाते हैं। हर टेस्ट बैटरी में कम से कम 42 का T-स्कोर चाहिए, और इसमें नेगेटिव मार्किंग नहीं है। दस्तावेज़ सत्यापन की मेरिट में CBT को 70% और CBAT को 30% महत्व मिलता है।' },
      ref: { en: 'CEN 03/2026, paras 3.4, 16.2 and 16.3', hi: 'CEN 03/2026, पैरा 3.4, 16.2 और 16.3' },
      url: cen,
    },
    {
      label: { en: 'Age and education (2026 notice)', hi: 'आयु और शिक्षा (2026 की सूचना)' },
      value: { en: '20 to 33 years on 01.07.2026, with the usual relaxations for reserved categories. Education: a graduate degree.', hi: '01.07.2026 को 20 से 33 वर्ष, आरक्षित वर्गों को नियम के अनुसार छूट। शिक्षा: स्नातक डिग्री।' },
      ref: { en: 'CEN 03/2026, paras 8 and 9', hi: 'CEN 03/2026, पैरा 8 और 9' },
      url: cen,
    },
    {
      label: { en: 'Eyesight', hi: 'आँखों की जाँच' },
      value: { en: 'Medical standard A-2: distant vision 6/9 in each eye without glasses, and colour, night and binocular vision tests. Candidates who have had LASIK or other eye surgery for glasses are not eligible.', hi: 'चिकित्सा मानक A-2: बिना चश्मे के हर आँख में दूर की दृष्टि 6/9, और रंग, रात और दोनों आँखों की दृष्टि की जाँच। जिन उम्मीदवारों ने चश्मा हटाने के लिए LASIK या दूसरी आँख की सर्जरी कराई है, वे पात्र नहीं हैं।' },
      ref: { en: 'CEN 03/2026, medical standard A-2', hi: 'CEN 03/2026, चिकित्सा मानक A-2' },
      url: cen,
    },
    {
      label: { en: 'Vacancies and dates (2026 notice)', hi: 'रिक्तियाँ और तारीख़ें (2026 की सूचना)' },
      value: { en: '119 posts across all RRBs. Online applications were open from 15.07.2026 to 14.08.2026.', hi: 'सभी RRB में कुल 119 पद। ऑनलाइन आवेदन 15.07.2026 से 14.08.2026 तक खुले थे।' },
      ref: { en: 'CEN 03/2026, para 1 and important dates', hi: 'CEN 03/2026, पैरा 1 और महत्वपूर्ण तारीख़ें' },
      url: cen,
    },
  ],
  pay: [
    {
      label: { en: 'Section Controller', hi: 'सेक्शन कंट्रोलर' },
      value: { en: 'Pay Level 6 (7th CPC), initial pay Rs 35,400.', hi: 'पे लेवल 6 (7वाँ वेतन आयोग), प्रारंभिक वेतन ₹35,400।' },
      ref: { en: 'CEN 03/2026, first table', hi: 'CEN 03/2026, पहली तालिका' },
      url: cen,
    },
  ],
  syllabus: [
    {
      name: { en: 'Analytical and Mathematical Capability', hi: 'विश्लेषणात्मक और गणितीय क्षमता' },
      topics: {
        en: ['Number system', 'Ratio and proportions', 'Averages', 'Percentages', 'Profit, loss and discounts', 'Time, speed, distance', 'Power and work', 'Algebra', 'Linear equations', 'Arithmetic progression', 'LCM, HCF', 'Geometry', 'Area and volumes', 'Probability and statistics (basic level only)', 'Multi-source data analysis from text, tables and graphs (charts, scatter plots, pie charts, statistical curves, Venn diagrams)', 'Data sufficiency', 'Data arrangement'],
        hi: ['संख्या पद्धति', 'अनुपात और समानुपात', 'औसत', 'प्रतिशत', 'लाभ, हानि और छूट', 'समय, चाल, दूरी', 'शक्ति और कार्य', 'बीजगणित', 'रैखिक समीकरण', 'समांतर श्रेढ़ी', 'LCM, HCF', 'ज्यामिति', 'क्षेत्रफल और आयतन', 'प्रायिकता और सांख्यिकी (केवल बुनियादी स्तर)', 'पाठ, तालिका और ग्राफ़ (चार्ट, स्कैटर प्लॉट, पाई चार्ट, सांख्यिकीय वक्र, वेन आरेख) से कई स्रोतों के आँकड़ों का विश्लेषण', 'आँकड़ों की पर्याप्तता', 'आँकड़ों की व्यवस्था'],
      },
    },
    {
      name: { en: 'Logical Capability', hi: 'तार्किक क्षमता' },
      topics: {
        en: ['Binary logic', 'Syllogism', 'Clocks and calendars', 'Assumptions', 'Blood relations', 'Family tree', 'Logic-based puzzles', 'Reading comprehension passages in English (history, society, literature, science, environment, abstract, mythology, technology and culture)'],
        hi: ['बाइनरी तर्क', 'न्याय निगमन (सिलोजिज़्म)', 'घड़ी और कैलेंडर', 'पूर्वधारणाएँ', 'रक्त संबंध', 'वंश वृक्ष', 'तर्क पर आधारित पहेलियाँ', 'अंग्रेज़ी में गद्यांश पर प्रश्न (इतिहास, समाज, साहित्य, विज्ञान, पर्यावरण, अमूर्त विषय, पौराणिक कथाएँ, तकनीक और संस्कृति)'],
      },
    },
    {
      name: { en: 'Mental Reasoning', hi: 'मानसिक तर्क' },
      topics: {
        en: ['Analogy', 'Series completion', 'Coding and decoding', 'Ranking and arrangements'],
        hi: ['सादृश्यता (एनालॉजी)', 'श्रृंखला पूर्ति', 'कोडिंग और डिकोडिंग', 'रैंकिंग और व्यवस्था'],
      },
    },
  ],
  syllabusSource: { name: 'Railway Recruitment Boards, CEN 03/2026 (Section Controller), para 16.1', url: cen },
  notConfirmed: {
    en: [
      'The section split (60, 20, 20): the notice says it is only indicative, and the table text in the copy we read was not cleanly laid out, so the split was read from the numbers adding up to 100.',
      'Practice here covers maths and reasoning only. The data analysis and English reading comprehension parts of the syllabus have no practice sets yet, so there is no mock test.',
    ],
    hi: [
      'सेक्शन का बँटवारा (60, 20, 20): सूचना के अनुसार यह केवल सांकेतिक है, और हमने जो प्रति पढ़ी उसमें तालिका का पाठ साफ़ क्रम में नहीं था, इसलिए बँटवारा संख्याओं के 100 तक जुड़ने से पढ़ा गया।',
      'यहाँ का अभ्यास केवल गणित और रीज़निंग का है। पाठ्यक्रम के आँकड़ा विश्लेषण और अंग्रेज़ी गद्यांश वाले हिस्सों के अभ्यास सेट अभी नहीं हैं, इसलिए मॉक टेस्ट नहीं है।',
    ],
  },
  intro: {
    en: [
      'RRB Section Controller is the railway exam for Section Controller posts at Pay Level 6, for graduates. The 2026 notice (CEN 03/2026) was for 119 posts.',
      'There is one computer based test of 100 questions in 120 minutes, mostly on maths, data analysis and reasoning, with 1/3 mark cut for a wrong answer. Those who qualify then take a computer based aptitude test (CBAT), which carries 30% of the merit.',
    ],
    hi: [
      'RRB सेक्शन कंट्रोलर स्नातकों के लिए पे लेवल 6 पर सेक्शन कंट्रोलर पदों की रेलवे परीक्षा है। 2026 की सूचना (CEN 03/2026) 119 पदों के लिए थी।',
      'इसमें 120 मिनट में 100 प्रश्नों का एक कंप्यूटर आधारित टेस्ट होता है, ज़्यादातर गणित, आँकड़ा विश्लेषण और रीज़निंग पर, और गलत उत्तर पर 1/3 अंक कटता है। पास होने वाले फिर कंप्यूटर आधारित अभिक्षमता परीक्षा (CBAT) देते हैं, जिसका मेरिट में 30% हिस्सा है।',
    ],
  },
  prepTips: {
    en: [
      'About 60 of the 100 questions are maths and data analysis: practise reading tables, bar graphs and pie charts quickly.',
      'Read one English passage a day and answer questions on its main idea, because reading comprehension is in the Logical Capability syllabus.',
      'You get 72 seconds a question, so slow down enough to be accurate: a wrong answer costs 1/3 mark.',
      'Check the eyesight rules early: the post needs 6/9 vision in each eye without glasses.',
    ],
    hi: [
      '100 में से लगभग 60 प्रश्न गणित और आँकड़ा विश्लेषण के हैं: तालिका, बार ग्राफ़ और पाई चार्ट जल्दी पढ़ने का अभ्यास करें।',
      'रोज़ अंग्रेज़ी का एक गद्यांश पढ़कर उसके मुख्य विचार पर प्रश्न हल करें, क्योंकि गद्यांश तार्किक क्षमता के पाठ्यक्रम में है।',
      'हर प्रश्न के लिए 72 सेकंड मिलते हैं, इसलिए सही उत्तर के लिए जल्दबाज़ी न करें: गलत उत्तर पर 1/3 अंक कटता है।',
      'आँखों के नियम पहले ही जाँच लें: इस पद के लिए बिना चश्मे के हर आँख में 6/9 दृष्टि चाहिए।',
    ],
  },
};
