// Exam pack: SSC CPO (Sub-Inspector in Delhi Police and CAPFs) Paper-I, with the later stages described in facts.
const pattern = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-cpo/ssc-details/exam-pattern';
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-cpo/ssc-details/syllabus-of-exam';
const eligibility = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-cpo/ssc-details/eligibility-criteria';

export default {
  id: 'ssc-cpo',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC CPO (Sub-Inspector)', hi: 'SSC CPO (सब-इंस्पेक्टर)' },
  fullName: { en: 'SSC Sub-Inspector in Delhi Police and Central Armed Police Forces Examination (CPO), Paper-I', hi: 'SSC दिल्ली पुलिस और केंद्रीय सशस्त्र पुलिस बलों में सब-इंस्पेक्टर परीक्षा (CPO), पेपर-I' },
  minutes: 120,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  // Three mocks need 150 different English questions and the English pool is smaller, so there is no mock yet.
  mock: false,
  sections: [
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 50 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Knowledge and General Awareness', hi: 'सामान्य ज्ञान और सामान्य जागरूकता' }, questions: 50 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude', hi: 'मात्रात्मक योग्यता' }, questions: 50 },
    { subject: 'english', name: { en: 'English Comprehension', hi: 'अंग्रेज़ी बोध' }, questions: 50 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SATHEE (IIT Kanpur), SSC CPO exam pattern, from the SSC CPO 2024 notice', url: pattern },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Stages (2024 notice)', hi: 'चरण (2024 की अधिसूचना)' },
      value: { en: 'Paper-I, then the Physical Standard Test and Physical Endurance Test (PST/PET), then Paper-II, then a Detailed Medical Examination. All stages are compulsory.', hi: 'पेपर-I, फिर शारीरिक मानक परीक्षा और शारीरिक सहनशक्ति परीक्षा (PST/PET), फिर पेपर-II, फिर विस्तृत चिकित्सा परीक्षा। सभी चरण ज़रूरी हैं।' },
      ref: { en: 'SATHEE CPO exam pattern page, scheme of examination', hi: 'SATHEE CPO परीक्षा पैटर्न पेज, परीक्षा योजना' },
      url: pattern,
    },
    {
      label: { en: 'Paper-I and Paper-II', hi: 'पेपर-I और पेपर-II' },
      value: { en: 'Paper-I: 200 questions, 200 marks, 2 hours, in four parts of 50. Paper-II: English Language and Comprehension, 200 questions, 200 marks, 2 hours. Both papers cut 0.25 mark for each wrong answer.', hi: 'पेपर-I: 50-50 के चार भागों में 200 प्रश्न, 200 अंक, 2 घंटे। पेपर-II: अंग्रेज़ी भाषा और बोध, 200 प्रश्न, 200 अंक, 2 घंटे। दोनों पेपर में हर गलत उत्तर पर 0.25 अंक कटता है।' },
      ref: { en: 'SATHEE CPO exam pattern page, Paper-I and Paper-II tables', hi: 'SATHEE CPO परीक्षा पैटर्न पेज, पेपर-I और पेपर-II तालिकाएँ' },
      url: pattern,
    },
    {
      label: { en: 'Physical Endurance Test, men', hi: 'शारीरिक सहनशक्ति परीक्षा, पुरुष' },
      value: { en: '100 metres in 16 seconds, 1.6 km in 6.5 minutes, long jump 3.65 m, high jump 1.2 m, shot put (16 lbs) 4.5 m. Three chances in the jumps and shot put.', hi: '100 मीटर 16 सेकंड में, 1.6 किमी 6.5 मिनट में, लंबी कूद 3.65 मीटर, ऊँची कूद 1.2 मीटर, गोला फेंक (16 पाउंड) 4.5 मीटर। कूद और गोला फेंक में तीन मौके।' },
      ref: { en: 'SATHEE CPO exam pattern page, PET', hi: 'SATHEE CPO परीक्षा पैटर्न पेज, PET' },
      url: pattern,
    },
    {
      label: { en: 'Physical Endurance Test, women', hi: 'शारीरिक सहनशक्ति परीक्षा, महिला' },
      value: { en: '100 metres in 18 seconds, 800 metres in 4 minutes, long jump 2.7 m, high jump 0.9 m. Three chances in the jumps.', hi: '100 मीटर 18 सेकंड में, 800 मीटर 4 मिनट में, लंबी कूद 2.7 मीटर, ऊँची कूद 0.9 मीटर। कूद में तीन मौके।' },
      ref: { en: 'SATHEE CPO exam pattern page, PET', hi: 'SATHEE CPO परीक्षा पैटर्न पेज, PET' },
      url: pattern,
    },
    {
      label: { en: 'Height (PST)', hi: 'लंबाई (PST)' },
      value: { en: 'Men 170 cm (165 cm for hill areas and others listed; 162.5 cm for Scheduled Tribes), chest 80 cm unexpanded and 85 cm expanded (77/82 cm for Scheduled Tribes). Women 157 cm (155 cm hill areas; 154 cm Scheduled Tribes).', hi: 'पुरुष 170 सेमी (पहाड़ी क्षेत्र और सूची के अन्य के लिए 165 सेमी; अनुसूचित जनजाति के लिए 162.5 सेमी), सीना बिना फुलाए 80 सेमी और फुलाकर 85 सेमी (अनुसूचित जनजाति के लिए 77/82 सेमी)। महिला 157 सेमी (पहाड़ी क्षेत्र 155 सेमी; अनुसूचित जनजाति 154 सेमी)।' },
      ref: { en: 'SATHEE CPO exam pattern page, PST', hi: 'SATHEE CPO परीक्षा पैटर्न पेज, PST' },
      url: pattern,
    },
    {
      label: { en: 'Age (2024 notice)', hi: 'आयु (2024 की अधिसूचना)' },
      value: { en: '20 to 25 years (born not earlier than 02-08-1999 and not later than 01-08-2004).', hi: '20 से 25 वर्ष (जन्म 02-08-1999 से पहले नहीं और 01-08-2004 के बाद नहीं)।' },
      ref: { en: 'SATHEE CPO eligibility page', hi: 'SATHEE CPO पात्रता पेज' },
      url: eligibility,
    },
  ],
  syllabus: [
    {
      name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' },
      topics: {
        en: ['Semantic, symbolic/number and figural analogy', 'Semantic, symbolic/number and figural classification', 'Semantic, number and figural series', 'Problem solving', 'Word building', 'Coding and decoding', 'Numerical and symbolic operations', 'Trends', 'Space orientation and space visualization', 'Venn diagrams', 'Drawing inferences', 'Punched hole / pattern folding and unfolding', 'Figural pattern folding and completion', 'Indexing, address matching, date and city matching', 'Classification of centre codes / roll numbers', 'Small and capital letters / numbers coding, decoding and classification', 'Embedded figures', 'Critical thinking, emotional intelligence, social intelligence'],
        hi: ['शाब्दिक, प्रतीक/संख्या और आकृति सादृश्य', 'शाब्दिक, प्रतीक/संख्या और आकृति वर्गीकरण', 'शाब्दिक, संख्या और आकृति श्रृंखला', 'समस्या समाधान', 'शब्द निर्माण', 'कोडिंग और डिकोडिंग', 'संख्यात्मक और प्रतीक संक्रियाएँ', 'प्रवृत्तियाँ (ट्रेंड्स)', 'दिशा-स्थिति और स्थान कल्पना', 'वेन आरेख', 'निष्कर्ष निकालना', 'छेद वाले कागज़ / पैटर्न मोड़ना और खोलना', 'आकृति पैटर्न मोड़ना और पूरा करना', 'अनुक्रमण, पता मिलान, तिथि और शहर मिलान', 'केंद्र कोड / रोल नंबर का वर्गीकरण', 'छोटे और बड़े अक्षर / संख्या की कोडिंग, डिकोडिंग और वर्गीकरण', 'अंतर्निहित आकृतियाँ', 'आलोचनात्मक सोच, भावनात्मक बुद्धि, सामाजिक बुद्धि'],
      },
    },
    {
      name: { en: 'General Knowledge and General Awareness', hi: 'सामान्य ज्ञान और सामान्य जागरूकता' },
      topics: {
        en: ['History', 'Culture', 'Geography', 'Economic scene', 'General polity and Indian Constitution', 'Scientific research'],
        hi: ['इतिहास', 'संस्कृति', 'भूगोल', 'आर्थिक परिदृश्य', 'सामान्य राजव्यवस्था और भारतीय संविधान', 'वैज्ञानिक अनुसंधान'],
      },
    },
    {
      name: { en: 'Quantitative Aptitude', hi: 'मात्रात्मक योग्यता' },
      topics: {
        en: ['Whole numbers, decimals, fractions and relationships between numbers', 'Percentage, ratio and proportion, square roots, averages', 'Interest, profit and loss, discount, partnership business', 'Mixture and alligation, time and distance, time and work', 'Basic algebraic identities of school algebra, elementary surds, graphs of linear equations', 'Triangle and its centres, congruence and similarity of triangles', 'Circle: chords, tangents, angles subtended by chords, common tangents', 'Mensuration: triangle, quadrilaterals, regular polygons, circle, right prism, right circular cone and cylinder, sphere, hemispheres, rectangular parallelepiped, regular right pyramid', 'Trigonometric ratio, degree and radian measures, standard identities, complementary angles, heights and distances', 'Histogram, frequency polygon, bar diagram and pie chart'],
        hi: ['पूर्ण संख्याएँ, दशमलव, भिन्न और संख्याओं के बीच संबंध', 'प्रतिशत, अनुपात और समानुपात, वर्गमूल, औसत', 'ब्याज, लाभ और हानि, छूट, साझेदारी व्यवसाय', 'मिश्रण और एलिगेशन, समय और दूरी, समय और कार्य', 'स्कूल बीजगणित की मूल सर्वसमिकाएँ, प्रारंभिक करणी, रैखिक समीकरणों के ग्राफ़', 'त्रिभुज और उसके केंद्र, त्रिभुजों की सर्वांगसमता और समरूपता', 'वृत्त: जीवा, स्पर्श रेखाएँ, जीवा द्वारा बने कोण, उभयनिष्ठ स्पर्श रेखाएँ', 'क्षेत्रमिति: त्रिभुज, चतुर्भुज, सम बहुभुज, वृत्त, लंब प्रिज़्म, लंब वृत्तीय शंकु और बेलन, गोला, अर्धगोला, आयताकार घनाभ, सम लंब पिरामिड', 'त्रिकोणमितीय अनुपात, डिग्री और रेडियन माप, मानक सर्वसमिकाएँ, पूरक कोण, ऊँचाई और दूरी', 'आयतचित्र (हिस्टोग्राम), बारंबारता बहुभुज, दंड आरेख और पाई चार्ट'],
      },
    },
    {
      name: { en: 'English Comprehension', hi: 'अंग्रेज़ी बोध' },
      topics: {
        en: ['Understanding of correct English', 'Basic comprehension and writing ability'],
        hi: ['सही अंग्रेज़ी की समझ', 'बुनियादी बोध और लेखन क्षमता'],
      },
    },
  ],
  syllabusSource: { name: 'SATHEE (IIT Kanpur), SSC CPO syllabus, from the SSC CPO 2024 notice', url: syllabusUrl },
  intro: {
    en: [
      'SSC CPO recruits Sub-Inspectors for Delhi Police and the Central Armed Police Forces. Paper-I has 200 questions in four parts of 50 (reasoning, general knowledge, quantitative aptitude and English), 1 mark each, in 2 hours. A wrong answer costs 0.25 marks.',
      'Those who pass go on to a height and chest check and a physical test (races, jumps and, for men, shot put), then Paper-II in English (200 questions) and a medical examination.',
    ],
    hi: [
      'SSC CPO से दिल्ली पुलिस और केंद्रीय सशस्त्र पुलिस बलों में सब-इंस्पेक्टर भर्ती होते हैं। पेपर-I में 50-50 के चार भागों (रीज़निंग, सामान्य ज्ञान, मात्रात्मक योग्यता और अंग्रेज़ी) में 200 प्रश्न होते हैं, हर प्रश्न 1 अंक का, 2 घंटे में। हर गलत उत्तर पर 0.25 अंक कटता है।',
      'पास होने वाले उम्मीदवार लंबाई-सीने की जाँच और शारीरिक परीक्षा (दौड़, कूद और पुरुषों के लिए गोला फेंक) तक जाते हैं, फिर अंग्रेज़ी का पेपर-II (200 प्रश्न) और चिकित्सा परीक्षा होती है।',
    ],
  },
  prepTips: {
    en: [
      'Paper-I gives 36 seconds a question on average (200 questions in 120 minutes): build speed with timed sets.',
      'English counts twice, as a Paper-I part and as the whole of Paper-II, so read and practise English every day.',
      'Start physical training early: men must run 1.6 km in 6.5 minutes and women 800 metres in 4 minutes (2024 notice).',
    ],
    hi: [
      'पेपर-I में औसतन 36 सेकंड प्रति प्रश्न मिलते हैं (120 मिनट में 200 प्रश्न): टाइमर लगाकर सेट हल करें और रफ़्तार बढ़ाएँ।',
      'अंग्रेज़ी दो बार गिनी जाती है, पेपर-I के एक भाग के रूप में और पूरे पेपर-II के रूप में, इसलिए रोज़ अंग्रेज़ी पढ़ें और अभ्यास करें।',
      'शारीरिक तैयारी जल्दी शुरू करें: पुरुषों को 1.6 किमी 6.5 मिनट में और महिलाओं को 800 मीटर 4 मिनट में दौड़ना होता है (2024 की अधिसूचना)।',
    ],
  },
};
