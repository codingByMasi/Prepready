// Exam pack: RRB Junior Engineer (JE, DMS, CMA), first stage CBT (CBT 1), from the official CEN 05/2025 notice.
const cen2025 = 'https://rrbranchi.gov.in/upload/files/pdf/04_14_24pm142384bf87cab8ba2918a287b376265c.pdf';
const cdgPage = 'https://www.rrbcdg.gov.in/2025-05-je.php';
const cen2026Page = 'https://rrbsecunderabad.gov.in/advertisement_category/cen-04-2026-je-dms/';

export default {
  id: 'rrb-je',
  country: 'in',
  group: 'railway',
  setsFrom: ['rrb-group-d', 'rrb-ntpc'],
  name: { en: 'RRB JE', hi: 'RRB JE' },
  fullName: { en: 'RRB Junior Engineer (JE, DMS, CMA), first stage (CBT 1)', hi: 'RRB जूनियर इंजीनियर (JE, DMS, CMA), पहला चरण (CBT 1)' },
  // Three mocks need 90 General Science questions and the science pool has 75 today, so mocks stay off until the pool grows.
  mock: false,
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  sections: [
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 30 },
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और तर्क' }, questions: 25 },
    { subject: 'awareness', name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 15 },
    { subject: 'science', name: { en: 'General Science', hi: 'सामान्य विज्ञान' }, questions: 30 },
  ],
  source: { name: 'Railway Recruitment Boards, CEN 05/2025 (JE, DMS, CMA), para 13.1 (copy on rrbranchi.gov.in)', url: cen2025 },
  official: { name: { en: 'Railway Recruitment Board Chandigarh, rrbcdg.gov.in (or your regional RRB website)', hi: 'रेलवे भर्ती बोर्ड चंडीगढ़, rrbcdg.gov.in (या आपके क्षेत्र की RRB वेबसाइट)' }, url: 'https://www.rrbcdg.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'CBT 1 (2025 notice)', hi: 'CBT 1 (2025 की सूचना)' },
      value: { en: '100 questions, 100 marks (1 mark each), 90 minutes, 1/3 mark cut for each wrong answer: Mathematics 30, General Intelligence and Reasoning 25, General Awareness 15, General Science 30.', hi: '100 प्रश्न, 100 अंक (हर प्रश्न 1 अंक), 90 मिनट, हर गलत उत्तर पर 1/3 अंक कटता है: गणित 30, सामान्य बुद्धि और तर्क 25, सामान्य जागरूकता 15, सामान्य विज्ञान 30।' },
      ref: { en: 'CEN 05/2025, para 13.1', hi: 'CEN 05/2025, पैरा 13.1' },
      url: cen2025,
    },
    {
      label: { en: 'Minimum marks to qualify', hi: 'पास होने के न्यूनतम अंक' },
      value: { en: 'UR 40%, EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%.', hi: 'UR 40%, EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%।' },
      ref: { en: 'CEN 05/2025, para 13.1', hi: 'CEN 05/2025, पैरा 13.1' },
      url: cen2025,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'CBT 1, then CBT 2, then document verification and a medical examination. CBT 1 marks are used to shortlist 15 times the vacancies for CBT 2.', hi: 'CBT 1, फिर CBT 2, फिर दस्तावेज़ सत्यापन और चिकित्सा परीक्षा। CBT 1 के अंकों से रिक्तियों के 15 गुना उम्मीदवार CBT 2 के लिए चुने जाते हैं।' },
      ref: { en: 'CEN 05/2025, paras 13.0(b) and 13.2', hi: 'CEN 05/2025, पैरा 13.0(b) और 13.2' },
      url: cen2025,
    },
    {
      label: { en: 'CBT 2', hi: 'CBT 2' },
      value: { en: '150 questions in 120 minutes, 1/3 mark cut for a wrong answer: General Awareness 15, Physics and Chemistry 15, Basics of Computers and Applications 10, Basics of Environment and Pollution Control 10, Technical Abilities 100 (from your engineering branch).', hi: '120 मिनट में 150 प्रश्न, गलत उत्तर पर 1/3 अंक कटता है: सामान्य जागरूकता 15, भौतिकी और रसायन 15, कंप्यूटर और अनुप्रयोगों की मूल बातें 10, पर्यावरण और प्रदूषण नियंत्रण की मूल बातें 10, तकनीकी योग्यता 100 (आपकी इंजीनियरिंग शाखा से)।' },
      ref: { en: 'CEN 05/2025, para 13.2', hi: 'CEN 05/2025, पैरा 13.2' },
      url: cen2025,
    },
    {
      label: { en: 'Age (2025 notice)', hi: 'आयु (2025 की सूचना)' },
      value: { en: '18 to 33 years on 01.01.2026, with the usual relaxations for reserved categories.', hi: '01.01.2026 को 18 से 33 वर्ष, आरक्षित वर्गों को नियम के अनुसार छूट।' },
      ref: { en: 'CEN 05/2025, paras 5.0 and 5.1', hi: 'CEN 05/2025, पैरा 5.0 और 5.1' },
      url: cen2025,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A three-year diploma in engineering or a bachelor\'s degree in engineering or technology, in the branch each post asks for (post-wise list in Annexure A).', hi: 'इंजीनियरिंग में तीन साल का डिप्लोमा या इंजीनियरिंग/टेक्नोलॉजी में स्नातक डिग्री, हर पद की माँगी गई शाखा में (पद के अनुसार सूची अनुलग्नक A में)।' },
      ref: { en: 'CEN 05/2025, para 13.3 and Annexure A', hi: 'CEN 05/2025, पैरा 13.3 और अनुलग्नक A' },
      url: cen2025,
    },
    {
      label: { en: 'Vacancies and dates (2025 notice)', hi: 'रिक्तियाँ और तारीख़ें (2025 की सूचना)' },
      value: { en: '2,569 posts at first (provisional), raised later by Corrigendum 1 of 14.11.2025. Online applications were open from 31.10.2025 to 30.11.2025.', hi: 'शुरू में 2,569 पद (अस्थायी), जिन्हें बाद में 14.11.2025 के शुद्धिपत्र 1 से बढ़ाया गया। ऑनलाइन आवेदन 31.10.2025 से 30.11.2025 तक खुले थे।' },
      ref: { en: 'CEN 05/2025, para 2.0; RRB Chandigarh CEN 05/2025 page', hi: 'CEN 05/2025, पैरा 2.0; RRB चंडीगढ़ का CEN 05/2025 पेज' },
      url: cdgPage,
    },
    {
      label: { en: 'Newer notice', hi: 'नई सूचना' },
      value: { en: 'A newer notice, CEN 04/2026 (JE and DMS), was listed on 13.08.2026. We could not open it, so this guide follows the 2025 notice. Check the new notice for any change.', hi: 'एक नई सूचना, CEN 04/2026 (JE और DMS), 13.08.2026 को जारी हुई। हम उसे खोल नहीं पाए, इसलिए यह गाइड 2025 की सूचना पर आधारित है। किसी बदलाव के लिए नई सूचना देखें।' },
      ref: { en: 'RRB Secunderabad, CEN 04/2026 page', hi: 'RRB सिकंदराबाद, CEN 04/2026 पेज' },
      url: cen2026Page,
    },
  ],
  pay: [
    {
      label: { en: 'Junior Engineer, Depot Material Superintendent, Chemical and Metallurgical Assistant', hi: 'जूनियर इंजीनियर, डिपो मटेरियल सुपरिंटेंडेंट, केमिकल और मेटलर्जिकल असिस्टेंट' },
      value: { en: 'Pay Level 6 (7th CPC), initial pay Rs 35,400.', hi: 'पे लेवल 6 (7वाँ वेतन आयोग), प्रारंभिक वेतन ₹35,400।' },
      ref: { en: 'CEN 05/2025, para 2.0 table', hi: 'CEN 05/2025, पैरा 2.0 की तालिका' },
      url: cen2025,
    },
  ],
  syllabus: [
    {
      name: { en: 'Mathematics', hi: 'गणित' },
      topics: {
        en: ['Number systems', 'BODMAS', 'Decimals', 'Fractions', 'LCM and HCF', 'Ratio and proportion', 'Percentages', 'Mensuration', 'Time and work', 'Time and distance', 'Simple and compound interest', 'Profit and loss', 'Algebra', 'Geometry', 'Trigonometry', 'Elementary statistics', 'Square root', 'Age calculations', 'Calendar and clock', 'Pipes and cistern'],
        hi: ['संख्या पद्धति', 'BODMAS', 'दशमलव', 'भिन्न', 'LCM और HCF', 'अनुपात और समानुपात', 'प्रतिशत', 'क्षेत्रमिति', 'समय और कार्य', 'समय और दूरी', 'साधारण और चक्रवृद्धि ब्याज', 'लाभ और हानि', 'बीजगणित', 'ज्यामिति', 'त्रिकोणमिति', 'प्रारंभिक सांख्यिकी', 'वर्गमूल', 'आयु संबंधी गणना', 'कैलेंडर और घड़ी', 'पाइप और टंकी'],
      },
    },
    {
      name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और तर्क' },
      topics: {
        en: ['Analogies', 'Alphabetical and number series', 'Coding and decoding', 'Mathematical operations', 'Relationships', 'Syllogism', 'Jumbling', 'Venn diagram', 'Data interpretation and sufficiency', 'Conclusions and decision making', 'Similarities and differences', 'Analytical reasoning', 'Classification', 'Directions', 'Statement, arguments and assumptions'],
        hi: ['सादृश्यता (एनालॉजी)', 'वर्णमाला और संख्या श्रृंखला', 'कोडिंग और डिकोडिंग', 'गणितीय संक्रियाएँ', 'संबंध', 'न्याय निगमन (सिलोजिज़्म)', 'जंबलिंग', 'वेन आरेख', 'आँकड़ों की व्याख्या और पर्याप्तता', 'निष्कर्ष और निर्णय लेना', 'समानताएँ और अंतर', 'विश्लेषणात्मक तर्क', 'वर्गीकरण', 'दिशाएँ', 'कथन, तर्क और पूर्वधारणाएँ'],
      },
    },
    {
      name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
      topics: {
        en: ['Current affairs', 'Indian geography', 'Culture and history of India, including the freedom struggle', 'Indian polity and constitution', 'Indian economy', 'Environmental issues concerning India and the world', 'Sports', 'General scientific and technological developments'],
        hi: ['करंट अफ़ेयर्स', 'भारत का भूगोल', 'भारत की संस्कृति और इतिहास, स्वतंत्रता संग्राम सहित', 'भारतीय राजव्यवस्था और संविधान', 'भारतीय अर्थव्यवस्था', 'भारत और विश्व से जुड़े पर्यावरण के मुद्दे', 'खेल', 'सामान्य वैज्ञानिक और तकनीकी विकास'],
      },
    },
    {
      name: { en: 'General Science', hi: 'सामान्य विज्ञान' },
      topics: {
        en: ['Physics, Chemistry and Life Sciences (up to 10th standard CBSE syllabus)'],
        hi: ['भौतिकी, रसायन विज्ञान और जीव विज्ञान (10वीं कक्षा के CBSE पाठ्यक्रम तक)'],
      },
    },
  ],
  syllabusSource: { name: 'Railway Recruitment Boards, CEN 05/2025 (JE, DMS, CMA), para 13.1', url: cen2025 },
  intro: {
    en: [
      'RRB JE is the railway exam for Junior Engineer, Depot Material Superintendent and Chemical and Metallurgical Assistant posts, all at Pay Level 6. The first stage, CBT 1, is the same for every branch.',
      'CBT 1 has 100 questions in 90 minutes: Mathematics 30, Reasoning 25, General Awareness 15 and General Science 30, with 1/3 mark cut for a wrong answer. Your engineering subject is tested later, in CBT 2.',
    ],
    hi: [
      'RRB JE रेलवे में जूनियर इंजीनियर, डिपो मटेरियल सुपरिंटेंडेंट और केमिकल और मेटलर्जिकल असिस्टेंट पदों की परीक्षा है, सभी पे लेवल 6 पर। पहला चरण CBT 1 हर शाखा के लिए एक जैसा है।',
      'CBT 1 में 90 मिनट में 100 प्रश्न होते हैं: गणित 30, रीज़निंग 25, सामान्य जागरूकता 15 और सामान्य विज्ञान 30, और गलत उत्तर पर 1/3 अंक कटता है। आपके इंजीनियरिंग विषय की परीक्षा बाद में CBT 2 में होती है।',
    ],
  },
  prepTips: {
    en: [
      'Mathematics and General Science are 60 of the 100 questions: make them your daily practice.',
      'General Science goes up to class 10 CBSE level: revise NCERT physics, chemistry and biology.',
      'You get 54 seconds a question, so time your practice sets and skip a question you cannot narrow down.',
      'Keep your branch subjects going alongside: CBT 2 has 100 technical questions.',
    ],
    hi: [
      '100 में से 60 प्रश्न गणित और सामान्य विज्ञान के होते हैं: इन्हें रोज़ के अभ्यास में रखें।',
      'सामान्य विज्ञान कक्षा 10 CBSE के स्तर तक है: NCERT की भौतिकी, रसायन और जीव विज्ञान दोहराएँ।',
      'हर प्रश्न के लिए 54 सेकंड मिलते हैं, इसलिए अभ्यास सेट टाइमर लगाकर करें और जिस प्रश्न में विकल्प कम न कर पाएँ उसे छोड़ दें।',
      'साथ-साथ अपनी शाखा के विषय भी पढ़ते रहें: CBT 2 में 100 तकनीकी प्रश्न होते हैं।',
    ],
  },
};
