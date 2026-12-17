// Exam pack: SSC JE (Junior Engineer, Civil, Electrical and Mechanical) Paper-I, with Paper-II described in facts.
const pattern = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-je/ssc-details/exam-pattern';
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-je/ssc-details/syllabus-of-exam';
const eligibility = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-je/ssc-details/eligibility-criteria';
const about = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-je/ssc-details/about-exam/';

export default {
  id: 'ssc-je',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC JE', hi: 'SSC JE' },
  fullName: { en: 'SSC Junior Engineer (Civil, Electrical and Mechanical) Examination, Paper-I', hi: 'SSC जूनियर इंजीनियर (सिविल, इलेक्ट्रिकल और मैकेनिकल) परीक्षा, पेपर-I' },
  minutes: 120,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  // We have no engineering practice bank, so there is no mock test; the General Engineering subject below is only a label.
  mock: false,
  sections: [
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 50 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 50 },
    { subject: 'science', name: { en: 'General Engineering (Civil and Structural, Electrical or Mechanical)', hi: 'सामान्य इंजीनियरिंग (सिविल और स्ट्रक्चरल, इलेक्ट्रिकल या मैकेनिकल)' }, questions: 100 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SATHEE (IIT Kanpur), SSC JE exam pattern, from the SSC JE 2024 notice', url: pattern },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Paper-I (2024 notice)', hi: 'पेपर-I (2024 की अधिसूचना)' },
      value: { en: '200 questions, 200 marks, 2 hours (2 hours 40 minutes for candidates eligible for a scribe), in Hindi and English. 0.25 mark is cut for each wrong answer.', hi: '200 प्रश्न, 200 अंक, 2 घंटे (स्क्राइब के पात्र उम्मीदवारों के लिए 2 घंटे 40 मिनट), हिंदी और अंग्रेज़ी में। हर गलत उत्तर पर 0.25 अंक कटता है।' },
      ref: { en: 'SATHEE JE exam pattern page, Paper-I', hi: 'SATHEE JE परीक्षा पैटर्न पेज, पेपर-I' },
      url: pattern,
    },
    {
      label: { en: 'Paper-II (2024 notice)', hi: 'पेपर-II (2024 की अधिसूचना)' },
      value: { en: 'General Engineering in the same part as Paper-I: 100 questions, 300 marks, 2 hours. 1 mark is cut for each wrong answer.', hi: 'पेपर-I वाले ही भाग में सामान्य इंजीनियरिंग: 100 प्रश्न, 300 अंक, 2 घंटे। हर गलत उत्तर पर 1 अंक कटता है।' },
      ref: { en: 'SATHEE JE exam pattern page, Paper-II', hi: 'SATHEE JE परीक्षा पैटर्न पेज, पेपर-II' },
      url: pattern,
    },
    {
      label: { en: 'Which engineering part', hi: 'कौन सा इंजीनियरिंग भाग' },
      value: { en: 'Civil stream: Part-A (Civil and Structural). Electrical: Part-B. Mechanical: Part-C. A candidate who answers a part other than their stream is rejected.', hi: 'सिविल स्ट्रीम: भाग-A (सिविल और स्ट्रक्चरल)। इलेक्ट्रिकल: भाग-B। मैकेनिकल: भाग-C। अपनी स्ट्रीम के अलावा दूसरा भाग हल करने वाले उम्मीदवार की उम्मीदवारी रद्द होती है।' },
      ref: { en: 'SATHEE JE exam pattern page, part selection', hi: 'SATHEE JE परीक्षा पैटर्न पेज, भाग का चयन' },
      url: pattern,
    },
    {
      label: { en: 'Age (2024 notice)', hi: 'आयु (2024 की अधिसूचना)' },
      value: { en: 'On 01-08-2024. Posts with an upper limit of 30 years: born 02-08-1994 to 01-08-2006. Posts with an upper limit of 32 years: born 02-08-1992 to 01-08-2006.', hi: '01-08-2024 को। 30 वर्ष ऊपरी सीमा वाले पद: जन्म 02-08-1994 से 01-08-2006। 32 वर्ष ऊपरी सीमा वाले पद: जन्म 02-08-1992 से 01-08-2006।' },
      ref: { en: 'SATHEE JE eligibility page', hi: 'SATHEE JE पात्रता पेज' },
      url: eligibility,
    },
  ],
  pay: [
    {
      label: { en: 'Junior Engineer (Group B, non-gazetted)', hi: 'जूनियर इंजीनियर (ग्रुप B, अराजपत्रित)' },
      value: { en: 'Level-6 (Rs 35,400-1,12,400) of the 7th Pay Commission pay matrix', hi: '7वें वेतन आयोग के वेतन मैट्रिक्स का स्तर-6 (रु. 35,400-1,12,400)' },
      ref: { en: 'SATHEE JE about the exam page (2024 notice)', hi: 'SATHEE JE परीक्षा परिचय पेज (2024 की अधिसूचना)' },
      url: about,
    },
  ],
  syllabus: [
    {
      name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' },
      topics: {
        en: ['Verbal and non-verbal questions', 'Analogies, similarities and differences', 'Space visualization', 'Problem solving'],
        hi: ['शाब्दिक और अशाब्दिक प्रश्न', 'सादृश्य, समानताएँ और अंतर', 'स्थान कल्पना', 'समस्या समाधान'],
      },
    },
    {
      name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
      topics: {
        en: ['Awareness of the environment around you', 'India and its neighbouring countries: history, culture, geography, economic scene, general polity and scientific research'],
        hi: ['आसपास के वातावरण की जानकारी', 'भारत और उसके पड़ोसी देश: इतिहास, संस्कृति, भूगोल, आर्थिक परिदृश्य, सामान्य राजव्यवस्था और वैज्ञानिक अनुसंधान'],
      },
    },
    {
      name: { en: 'Civil and Structural Engineering (Part-A)', hi: 'सिविल और स्ट्रक्चरल इंजीनियरिंग (भाग-A)' },
      topics: {
        en: ['Building materials', 'Estimating, costing and valuation', 'Surveying', 'Soil mechanics', 'Hydraulics', 'Irrigation engineering', 'Transportation engineering', 'Environmental engineering', 'Theory of structures', 'Concrete technology', 'RCC design', 'Steel design'],
        hi: ['भवन सामग्री', 'आकलन, लागत और मूल्यांकन', 'सर्वेक्षण', 'मृदा यांत्रिकी', 'द्रवचालिकी (हाइड्रोलिक्स)', 'सिंचाई इंजीनियरिंग', 'परिवहन इंजीनियरिंग', 'पर्यावरण इंजीनियरिंग', 'संरचनाओं का सिद्धांत', 'कंक्रीट तकनीक', 'RCC डिज़ाइन', 'स्टील डिज़ाइन'],
      },
    },
    {
      name: { en: 'Electrical Engineering (Part-B)', hi: 'इलेक्ट्रिकल इंजीनियरिंग (भाग-B)' },
      topics: {
        en: ['Basic concepts', 'Circuit law', 'Magnetic circuit', 'AC fundamentals', 'Measurement and measuring instruments', 'Electrical machines', 'Fractional kilowatt motors and single-phase induction motors', 'Synchronous machines', 'Generation, transmission and distribution', 'Estimation and costing', 'Utilization of electrical energy', 'Basic electronics'],
        hi: ['मूल अवधारणाएँ', 'परिपथ नियम', 'चुंबकीय परिपथ', 'AC के मूल सिद्धांत', 'मापन और मापक यंत्र', 'विद्युत मशीनें', 'फ़्रैक्शनल किलोवाट मोटर और एकल-फ़ेज़ प्रेरण मोटर', 'तुल्यकालिक (सिंक्रोनस) मशीनें', 'उत्पादन, पारेषण और वितरण', 'आकलन और लागत', 'विद्युत ऊर्जा का उपयोग', 'मूल इलेक्ट्रॉनिक्स'],
      },
    },
    {
      name: { en: 'Mechanical Engineering (Part-C)', hi: 'मैकेनिकल इंजीनियरिंग (भाग-C)' },
      topics: {
        en: ['Theory of machines and machine design', 'Engineering mechanics and strength of materials', 'Properties of pure substances, first and second laws of thermodynamics', 'Air standard cycles for IC engines, Rankine cycle, boilers', 'Air compressors, refrigeration cycles, nozzles and steam turbines', 'Properties and classification of fluids, fluid statics, measurement of fluid pressure', 'Fluid kinematics, dynamics of ideal fluids, measurement of flow rate', 'Hydraulic turbines, centrifugal pump', 'Classification of steel'],
        hi: ['मशीनों का सिद्धांत और मशीन डिज़ाइन', 'इंजीनियरिंग यांत्रिकी और पदार्थों की सामर्थ्य', 'शुद्ध पदार्थों के गुण, ऊष्मागतिकी के पहले और दूसरे नियम', 'IC इंजन के लिए एयर स्टैंडर्ड चक्र, रैंकिन चक्र, बॉयलर', 'एयर कंप्रेसर, प्रशीतन चक्र, नोज़ल और भाप टर्बाइन', 'तरलों के गुण और वर्गीकरण, तरल स्थैतिकी, तरल दाब का मापन', 'तरल शुद्धगतिकी, आदर्श तरलों की गतिकी, प्रवाह दर का मापन', 'हाइड्रोलिक टर्बाइन, अपकेंद्री पंप', 'स्टील का वर्गीकरण'],
      },
    },
  ],
  syllabusSource: { name: 'SATHEE (IIT Kanpur), SSC JE syllabus, from the SSC JE 2024 notice', url: syllabusUrl },
  intro: {
    en: [
      'SSC JE recruits Junior Engineers (Civil, Electrical and Mechanical). Paper-I has 200 questions: 50 reasoning, 50 general awareness and 100 general engineering in your own stream, 1 mark each, in 2 hours. A wrong answer costs 0.25 marks.',
      'Paper-II is general engineering only: 100 questions worth 300 marks in 2 hours, with 1 mark cut for each wrong answer. Our practice sets cover the reasoning and general awareness parts; we have no engineering questions yet.',
    ],
    hi: [
      'SSC JE से जूनियर इंजीनियर (सिविल, इलेक्ट्रिकल और मैकेनिकल) भर्ती होते हैं। पेपर-I में 200 प्रश्न होते हैं: 50 रीज़निंग, 50 सामान्य जागरूकता और आपकी अपनी स्ट्रीम के 100 सामान्य इंजीनियरिंग, हर प्रश्न 1 अंक का, 2 घंटे में। हर गलत उत्तर पर 0.25 अंक कटता है।',
      'पेपर-II केवल सामान्य इंजीनियरिंग का है: 2 घंटे में 300 अंकों के 100 प्रश्न, हर गलत उत्तर पर 1 अंक कटता है। हमारे अभ्यास सेट रीज़निंग और सामान्य जागरूकता वाले भाग के लिए हैं; इंजीनियरिंग के प्रश्न अभी हमारे पास नहीं हैं।',
    ],
  },
  prepTips: {
    en: [
      'General engineering is half of Paper-I and all of Paper-II, so give most of your time to your own stream.',
      'Paper-II cuts 1 of a question\'s 3 marks for each wrong answer, so guess there only when you can rule out at least one option.',
      'Use our reasoning and general awareness sets for the other half of Paper-I.',
    ],
    hi: [
      'सामान्य इंजीनियरिंग पेपर-I का आधा और पूरा पेपर-II है, इसलिए ज़्यादातर समय अपनी स्ट्रीम को दें।',
      'पेपर-II में हर गलत उत्तर पर प्रश्न के 3 में से 1 अंक कटता है, इसलिए वहाँ अंदाज़ा तभी लगाएँ जब कम से कम एक विकल्प हटा सकें।',
      'पेपर-I के बाक़ी आधे भाग के लिए हमारे रीज़निंग और सामान्य जागरूकता सेट करें।',
    ],
  },
};
