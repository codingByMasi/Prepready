// Exam pack: SSC MTS (Multi-Tasking Non-Technical Staff) and Havaldar computer based exam, two sessions on the same day.
const pattern = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-mts/ssc-details/exam-pattern';
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-mts/ssc-details/syllabus-of-exam';
const eligibility = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-mts/ssc-details/eligibility-criteria';
const about = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-mts/ssc-details/about-exam/';

export default {
  id: 'ssc-mts',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC MTS and Havaldar', hi: 'SSC MTS और हवलदार' },
  fullName: { en: 'SSC Multi-Tasking (Non-Technical) Staff and Havaldar (CBIC and CBN) Examination', hi: 'SSC मल्टी-टास्किंग (गैर-तकनीकी) स्टाफ और हवलदार (CBIC और CBN) परीक्षा' },
  minutes: 90,
  marksPerQuestion: 3,
  // Session I has no negative marking and Session II cuts 1 mark, but the mock test can only use one rule for the whole paper, so there is no mock yet.
  negative: { value: 1, label: { en: '−1 mark in Session II only, none in Session I', hi: 'केवल सत्र II में −1 अंक, सत्र I में कोई नहीं' } },
  mock: false,
  sections: [
    { subject: 'maths', name: { en: 'Session I: Numerical and Mathematical Ability', hi: 'सत्र I: संख्यात्मक और गणितीय क्षमता' }, questions: 20 },
    { subject: 'reasoning', name: { en: 'Session I: Reasoning Ability and Problem Solving', hi: 'सत्र I: तर्क क्षमता और समस्या समाधान' }, questions: 20 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'Session II: General Awareness', hi: 'सत्र II: सामान्य जागरूकता' }, questions: 25 },
    { subject: 'english', name: { en: 'Session II: English Language and Comprehension', hi: 'सत्र II: अंग्रेज़ी भाषा और बोध' }, questions: 25 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SATHEE (IIT Kanpur), SSC MTS exam pattern, from the SSC MTS 2025 notice', url: pattern },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Computer based exam (2025 notice)', hi: 'कंप्यूटर आधारित परीक्षा (2025 की अधिसूचना)' },
      value: { en: 'Two sessions on the same day, both compulsory. Session I: 40 questions, 120 marks, 45 minutes, no negative marking. Session II: 50 questions, 150 marks, 45 minutes, 1 mark cut for each wrong answer. Each question carries 3 marks.', hi: 'एक ही दिन दो सत्र, दोनों ज़रूरी। सत्र I: 40 प्रश्न, 120 अंक, 45 मिनट, कोई नेगेटिव मार्किंग नहीं। सत्र II: 50 प्रश्न, 150 अंक, 45 मिनट, हर गलत उत्तर पर 1 अंक कटता है। हर प्रश्न 3 अंक का है।' },
      ref: { en: 'SATHEE MTS exam pattern page, session table and negative marking', hi: 'SATHEE MTS परीक्षा पैटर्न पेज, सत्र तालिका और नेगेटिव मार्किंग' },
      url: pattern,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'MTS: computer based exam only. Havaldar: computer based exam, then a Physical Efficiency Test (PET) and Physical Standard Test (PST).', hi: 'MTS: केवल कंप्यूटर आधारित परीक्षा। हवलदार: कंप्यूटर आधारित परीक्षा, फिर शारीरिक दक्षता परीक्षा (PET) और शारीरिक मानक परीक्षा (PST)।' },
      ref: { en: 'SATHEE MTS exam pattern page, scheme of examination', hi: 'SATHEE MTS परीक्षा पैटर्न पेज, परीक्षा योजना' },
      url: pattern,
    },
    {
      label: { en: 'Havaldar walk (PET)', hi: 'हवलदार पैदल चाल (PET)' },
      value: { en: 'Men: walk 1600 metres in 15 minutes. Women: walk 1 km in 20 minutes.', hi: 'पुरुष: 1600 मीटर 15 मिनट में पैदल चलना। महिला: 1 किमी 20 मिनट में पैदल चलना।' },
      ref: { en: 'SATHEE MTS exam pattern page, PET', hi: 'SATHEE MTS परीक्षा पैटर्न पेज, PET' },
      url: pattern,
    },
    {
      label: { en: 'Havaldar height and chest (PST)', hi: 'हवलदार लंबाई और सीना (PST)' },
      value: { en: 'Men: height 157.5 cm; chest 81 cm fully expanded with at least 5 cm expansion. Women: height 152 cm, weight 48 kg. Garhwalis, Assamese, Gorkhas and Scheduled Tribes get height relaxation (5 cm men, 2.5 cm women) and women in these groups 2 kg weight relaxation.', hi: 'पुरुष: लंबाई 157.5 सेमी; सीना पूरा फुलाकर 81 सेमी, कम से कम 5 सेमी फुलाव। महिला: लंबाई 152 सेमी, वज़न 48 किग्रा। गढ़वाली, असमिया, गोरखा और अनुसूचित जनजाति को लंबाई में छूट (पुरुष 5 सेमी, महिला 2.5 सेमी) और इन वर्गों की महिलाओं को वज़न में 2 किग्रा छूट।' },
      ref: { en: 'SATHEE MTS exam pattern page, PST', hi: 'SATHEE MTS परीक्षा पैटर्न पेज, PST' },
      url: pattern,
    },
    {
      label: { en: 'Age (2025 notice)', hi: 'आयु (2025 की अधिसूचना)' },
      value: { en: 'On 01-08-2025. MTS: 18 to 25 years (born 02-08-2000 to 01-08-2007). Havaldar in CBIC and CBN: 18 to 27 years (born 02-08-1998 to 01-08-2007).', hi: '01-08-2025 को। MTS: 18 से 25 वर्ष (जन्म 02-08-2000 से 01-08-2007)। CBIC और CBN में हवलदार: 18 से 27 वर्ष (जन्म 02-08-1998 से 01-08-2007)।' },
      ref: { en: 'SATHEE MTS eligibility page', hi: 'SATHEE MTS पात्रता पेज' },
      url: eligibility,
    },
  ],
  pay: [
    {
      label: { en: 'MTS and Havaldar', hi: 'MTS और हवलदार' },
      value: { en: 'Pay Level-1 of the 7th Pay Commission pay matrix', hi: '7वें वेतन आयोग के वेतन मैट्रिक्स का वेतन स्तर-1' },
      ref: { en: 'SATHEE MTS about the exam page (2024 notice)', hi: 'SATHEE MTS परीक्षा परिचय पेज (2024 की अधिसूचना)' },
      url: about,
    },
  ],
  notConfirmed: {
    en: [
      'Education needed: the pages we could read do not state it, and the SSC website could not be reached to read the notice.',
    ],
    hi: [
      'ज़रूरी शिक्षा: जो पेज हम पढ़ पाए उनमें यह नहीं लिखा, और विज्ञप्ति पढ़ने के लिए SSC की वेबसाइट नहीं खुल सकी।',
    ],
  },
  syllabus: [
    {
      name: { en: 'Numerical and Mathematical Ability', hi: 'संख्यात्मक और गणितीय क्षमता' },
      topics: {
        en: ['Integers and whole numbers', 'LCM and HCF', 'Decimals and fractions', 'Relationship between numbers', 'Fundamental arithmetic operations and BODMAS', 'Percentage', 'Ratio and proportions, direct and inverse proportions', 'Work and time', 'Averages', 'Simple interest', 'Profit and loss, discount', 'Area and perimeter of basic geometric figures', 'Distance and time', 'Lines and angles', 'Interpretation of simple graphs and data', 'Square and square roots'],
        hi: ['पूर्णांक और पूर्ण संख्याएँ', 'LCM और HCF', 'दशमलव और भिन्न', 'संख्याओं के बीच संबंध', 'मूल अंकगणितीय संक्रियाएँ और BODMAS', 'प्रतिशत', 'अनुपात और समानुपात, प्रत्यक्ष और व्युत्क्रम समानुपात', 'कार्य और समय', 'औसत', 'साधारण ब्याज', 'लाभ और हानि, छूट', 'मूल ज्यामितीय आकृतियों का क्षेत्रफल और परिमाप', 'दूरी और समय', 'रेखाएँ और कोण', 'सरल ग्राफ़ और आँकड़ों की व्याख्या', 'वर्ग और वर्गमूल'],
      },
    },
    {
      name: { en: 'Reasoning Ability and Problem Solving', hi: 'तर्क क्षमता और समस्या समाधान' },
      topics: {
        en: ['Alpha-numeric series', 'Coding and decoding', 'Analogy', 'Following directions', 'Similarities and differences', 'Jumbling', 'Problem solving and analysis', 'Non-verbal reasoning based on diagrams', 'Age calculations', 'Calendar and clock'],
        hi: ['अक्षर-संख्या श्रृंखला', 'कोडिंग और डिकोडिंग', 'सादृश्य', 'दिशा निर्देश', 'समानताएँ और अंतर', 'क्रम बदलना (जंबलिंग)', 'समस्या समाधान और विश्लेषण', 'आरेख पर आधारित अशाब्दिक तर्क', 'आयु गणना', 'कैलेंडर और घड़ी'],
      },
    },
    {
      name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
      topics: {
        en: ['Social studies: history, geography, art and culture, civics, economics', 'General science and environmental studies up to 10th standard'],
        hi: ['सामाजिक अध्ययन: इतिहास, भूगोल, कला और संस्कृति, नागरिक शास्त्र, अर्थशास्त्र', 'कक्षा 10 तक का सामान्य विज्ञान और पर्यावरण अध्ययन'],
      },
    },
    {
      name: { en: 'English Language and Comprehension', hi: 'अंग्रेज़ी भाषा और बोध' },
      topics: {
        en: ['Vocabulary, grammar, sentence structure', 'Synonyms, antonyms and correct usage', 'A simple paragraph with questions on it'],
        hi: ['शब्दावली, व्याकरण, वाक्य रचना', 'समानार्थी, विलोम और सही प्रयोग', 'एक सरल अनुच्छेद और उस पर प्रश्न'],
      },
    },
  ],
  syllabusSource: { name: 'SATHEE (IIT Kanpur), SSC MTS syllabus, from the SSC MTS 2025 notice', url: syllabusUrl },
  intro: {
    en: [
      'SSC MTS recruits Multi-Tasking (Non-Technical) Staff and Havaldars for CBIC and CBN. The computer based exam has two sessions on the same day: 90 questions worth 3 marks each, 270 marks in all.',
      'Session I (maths and reasoning, 45 minutes) has no negative marking. Session II (general awareness and English, 45 minutes) cuts 1 mark for each wrong answer. Havaldar candidates also take a walk test and a height and chest check.',
    ],
    hi: [
      'SSC MTS से मल्टी-टास्किंग (गैर-तकनीकी) स्टाफ और CBIC व CBN के लिए हवलदार भर्ती होते हैं। कंप्यूटर आधारित परीक्षा में एक ही दिन दो सत्र होते हैं: 3-3 अंक के 90 प्रश्न, कुल 270 अंक।',
      'सत्र I (गणित और रीज़निंग, 45 मिनट) में नेगेटिव मार्किंग नहीं है। सत्र II (सामान्य जागरूकता और अंग्रेज़ी, 45 मिनट) में हर गलत उत्तर पर 1 अंक कटता है। हवलदार के उम्मीदवारों की पैदल चाल परीक्षा और लंबाई-सीने की जाँच भी होती है।',
    ],
  },
  prepTips: {
    en: [
      'Session I has no negative marking, so answer every maths and reasoning question before time runs out.',
      'In Session II a wrong answer costs 1 of the 3 marks, so guess only when you can rule out at least one option.',
      'The general awareness syllabus is social studies and science up to class 10: revise your school books.',
    ],
    hi: [
      'सत्र I में नेगेटिव मार्किंग नहीं है, इसलिए समय ख़त्म होने से पहले गणित और रीज़निंग के हर प्रश्न का उत्तर दें।',
      'सत्र II में गलत उत्तर पर 3 में से 1 अंक कटता है, इसलिए अंदाज़ा तभी लगाएँ जब कम से कम एक विकल्प हटा सकें।',
      'सामान्य जागरूकता का पाठ्यक्रम कक्षा 10 तक का सामाजिक अध्ययन और विज्ञान है: अपनी स्कूल की किताबें दोहराएँ।',
    ],
  },
};
