// Exam pack: SSC JE (Junior Engineer and Scientific Assistant posts) Paper-I, with Paper-II described in facts, from the SSC JE 2026 notice.
// The 2026 notice, as published by the India Meteorological Department, because ssc.gov.in could not be reached.
const notice = 'https://internal.imd.gov.in/recruits/20260907_rec_288.pdf';
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-je/ssc-details/syllabus-of-exam';

export default {
  id: 'ssc-je',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC JE', hi: 'SSC JE' },
  fullName: { en: 'SSC Junior Engineer Examination (Junior Engineer and Scientific Assistant posts), Paper-I', hi: 'SSC जूनियर इंजीनियर परीक्षा (जूनियर इंजीनियर और वैज्ञानिक सहायक पद), पेपर-I' },
  minutes: 120,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  // We have no engineering practice bank, so there is no mock test; the General Engineering subject below is only a label.
  mock: false,
  sections: [
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 50 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 50 },
    { subject: 'science', name: { en: 'Subject part you opted for (Part-A to Part-G)', hi: 'आपका चुना हुआ विषय भाग (भाग-A से भाग-G)' }, questions: 100 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SSC, Junior Engineer Examination, 2026 notice (copy on the India Meteorological Department site)', url: notice },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Paper-I (2026 notice)', hi: 'पेपर-I (2026 की अधिसूचना)' },
      value: { en: '200 questions, 200 marks, 2 hours (2 hours 40 minutes for candidates eligible for a scribe): Reasoning 50, General Awareness 50 and your subject part 100. 0.25 mark is cut for each wrong answer.', hi: '200 प्रश्न, 200 अंक, 2 घंटे (स्क्राइब के पात्र उम्मीदवारों के लिए 2 घंटे 40 मिनट): रीज़निंग 50, सामान्य जागरूकता 50 और आपका विषय भाग 100। हर गलत उत्तर पर 0.25 अंक कटता है।' },
      ref: { en: '2026 notice, scheme of Paper-I', hi: '2026 की अधिसूचना, पेपर-I की योजना' },
      url: notice,
    },
    {
      label: { en: 'Paper-II (2026 notice)', hi: 'पेपर-II (2026 की अधिसूचना)' },
      value: { en: 'Your subject part only: 100 questions, 300 marks, 2 hours (2 hours 40 minutes with a scribe). 1 mark is cut for each wrong answer.', hi: 'केवल आपका विषय भाग: 100 प्रश्न, 300 अंक, 2 घंटे (स्क्राइब के साथ 2 घंटे 40 मिनट)। हर गलत उत्तर पर 1 अंक कटता है।' },
      ref: { en: '2026 notice, scheme of Paper-II', hi: '2026 की अधिसूचना, पेपर-II की योजना' },
      url: notice,
    },
    {
      label: { en: 'Subject parts', hi: 'विषय भाग' },
      value: { en: 'Part-A Civil Engineering for JE (Civil); Part-B Electrical for JE (Electrical); Part-C Mechanical for JE (Mechanical); Part-D Computer Science and IT, Part-E Electronics and Telecommunication, or Part-F Physics for Scientific Assistant in IMD; Part-G Telecommunications for JE (Telecom). You answer the part you opted for in the form, and it cannot be changed later.', hi: 'भाग-A सिविल इंजीनियरिंग, JE (सिविल) के लिए; भाग-B इलेक्ट्रिकल, JE (इलेक्ट्रिकल) के लिए; भाग-C मैकेनिकल, JE (मैकेनिकल) के लिए; भाग-D कंप्यूटर साइंस और IT, भाग-E इलेक्ट्रॉनिक्स और दूरसंचार, या भाग-F भौतिकी, IMD में वैज्ञानिक सहायक के लिए; भाग-G दूरसंचार, JE (टेलीकॉम) के लिए। आप वही भाग हल करते हैं जो फ़ॉर्म में चुना था, और उसे बाद में बदला नहीं जा सकता।' },
      ref: { en: '2026 notice, para 13.1.1 and scheme of examination', hi: '2026 की अधिसूचना, पैरा 13.1.1 और परीक्षा योजना' },
      url: notice,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की अधिसूचना)' },
      value: { en: 'On 01.08.2026. Posts with an upper limit of 30 years: born 02.08.1996 to 01.08.2008. Posts with an upper limit of 32 years: born 02.08.1994 to 01.08.2008.', hi: '01.08.2026 को। 30 वर्ष ऊपरी सीमा वाले पद: जन्म 02.08.1996 से 01.08.2008। 32 वर्ष ऊपरी सीमा वाले पद: जन्म 02.08.1994 से 01.08.2008।' },
      ref: { en: '2026 notice, age limit paragraph', hi: '2026 की अधिसूचना, आयु सीमा वाला पैरा' },
      url: notice,
    },
    {
      label: { en: 'Vacancies (2026 notice)', hi: 'रिक्तियाँ (2026 की अधिसूचना)' },
      value: { en: '1,748, a tentative number.', hi: '1,748, यह अस्थायी संख्या है।' },
      ref: { en: '2026 notice, vacancies paragraph', hi: '2026 की अधिसूचना, रिक्तियों वाला पैरा' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'All posts (Group B)', hi: 'सभी पद (ग्रुप B)' },
      value: { en: 'Level-6 (Rs 35,400-1,12,400) of the 7th Pay Commission pay matrix', hi: '7वें वेतन आयोग के वेतन मैट्रिक्स का स्तर-6 (रु. 35,400-1,12,400)' },
      ref: { en: '2026 notice, pay paragraph', hi: '2026 की अधिसूचना, वेतन वाला पैरा' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'Education needed for each post: it differs by department, so read the post table in the notice.',
      'Whether Paper-I has a separate timer for each part: the notice text we read does not say.',
      'The syllabus below is from the 2024 notice and covers Parts A to C only.',
    ],
    hi: [
      'हर पद के लिए ज़रूरी शिक्षा: यह विभाग के हिसाब से अलग है, इसलिए अधिसूचना में पदों की तालिका पढ़ें।',
      'पेपर-I में हर भाग का अलग टाइमर है या नहीं: जो अधिसूचना हमने पढ़ी, उसमें यह नहीं लिखा।',
      'नीचे का पाठ्यक्रम 2024 की अधिसूचना से है और केवल भाग A से C का है।',
    ],
  },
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
      'SSC JE recruits Junior Engineers and, in the 2026 notice, also Scientific Assistants for the India Meteorological Department. Paper-I has 200 questions: 50 reasoning, 50 general awareness and 100 from the subject part you opted for, 1 mark each, in 2 hours. A wrong answer costs 0.25 marks.',
      'Paper-II is your subject part only: 100 questions worth 300 marks in 2 hours, with 1 mark cut for each wrong answer. Our practice sets cover the reasoning and general awareness parts; we have no engineering questions yet.',
    ],
    hi: [
      'SSC JE से जूनियर इंजीनियर भर्ती होते हैं, और 2026 की अधिसूचना में भारत मौसम विज्ञान विभाग के वैज्ञानिक सहायक भी। पेपर-I में 200 प्रश्न होते हैं: 50 रीज़निंग, 50 सामान्य जागरूकता और आपके चुने हुए विषय भाग के 100, हर प्रश्न 1 अंक का, 2 घंटे में। हर गलत उत्तर पर 0.25 अंक कटता है।',
      'पेपर-II केवल आपके विषय भाग का है: 2 घंटे में 300 अंकों के 100 प्रश्न, हर गलत उत्तर पर 1 अंक कटता है। हमारे अभ्यास सेट रीज़निंग और सामान्य जागरूकता वाले भाग के लिए हैं; इंजीनियरिंग के प्रश्न अभी हमारे पास नहीं हैं।',
    ],
  },
  prepTips: {
    en: [
      'Your subject part is half of Paper-I and all of Paper-II, so give most of your time to it.',
      'Paper-II cuts 1 of a question\'s 3 marks for each wrong answer, so guess there only when you can rule out at least one option.',
      'Use our reasoning and general awareness sets for the other half of Paper-I.',
    ],
    hi: [
      'आपका विषय भाग पेपर-I का आधा और पूरा पेपर-II है, इसलिए ज़्यादातर समय उसे दें।',
      'पेपर-II में हर गलत उत्तर पर प्रश्न के 3 में से 1 अंक कटता है, इसलिए वहाँ अंदाज़ा तभी लगाएँ जब कम से कम एक विकल्प हटा सकें।',
      'पेपर-I के बाक़ी आधे भाग के लिए हमारे रीज़निंग और सामान्य जागरूकता सेट करें।',
    ],
  },
};
