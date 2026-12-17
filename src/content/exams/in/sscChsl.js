// Exam pack: SSC CHSL (Combined Higher Secondary Level) Tier-I, guide only because negative marking could not be confirmed.
const pattern = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-chsl/ssc-details/exam-pattern';
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-chsl/ssc-details/syllabus-of-exam/';
const eligibility = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-chsl/ssc-details/eligibility-criteria';
const about = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-chsl/ssc-details/about-exam/';

export default {
  id: 'ssc-chsl',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC CHSL', hi: 'SSC CHSL' },
  fullName: { en: 'SSC Combined Higher Secondary (10+2) Level Examination (CHSL), Tier-I', hi: 'SSC संयुक्त उच्चतर माध्यमिक (10+2) स्तरीय परीक्षा (CHSL), टियर-I' },
  // Negative marking was not stated in any source we could read, so there is no mock test or marks calculator yet.
  patternConfirmed: false,
  minutes: 60,
  marksPerQuestion: 2,
  totalQuestions: 100,
  totalMarks: 200,
  negative: { value: null, label: { en: 'negative marking not confirmed', hi: 'नेगेटिव मार्किंग की पुष्टि नहीं' } },
  sections: [
    { subject: 'english', name: { en: 'English Language (Basic Knowledge)', hi: 'अंग्रेज़ी भाषा (बुनियादी ज्ञान)' }, questions: 25 },
    { subject: 'reasoning', name: { en: 'General Intelligence', hi: 'सामान्य बुद्धि' }, questions: 25 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude (Basic Arithmetic Skill)', hi: 'मात्रात्मक योग्यता (बुनियादी अंकगणित कौशल)' }, questions: 25 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 25 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SATHEE (IIT Kanpur), SSC CHSL exam pattern, from the SSC CHSL 2025 notice', url: pattern },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Tier-I (2025 notice)', hi: 'टियर-I (2025 की अधिसूचना)' },
      value: { en: '4 parts of 25 questions and 50 marks each (100 questions, 200 marks), 60 minutes in all (80 minutes for candidates eligible for a scribe).', hi: '25 प्रश्न और 50 अंक वाले 4 भाग (100 प्रश्न, 200 अंक), कुल 60 मिनट (स्क्राइब के पात्र उम्मीदवारों के लिए 80 मिनट)।' },
      ref: { en: 'SATHEE CHSL exam pattern page, Tier-I table', hi: 'SATHEE CHSL परीक्षा पैटर्न पेज, टियर-I तालिका' },
      url: pattern,
    },
    {
      label: { en: 'Tier-II (2025 notice)', hi: 'टियर-II (2025 की अधिसूचना)' },
      value: { en: 'Session I: Mathematical Abilities 30 and Reasoning 30 questions; English Language and Comprehension 40 and General Awareness 20 questions; Computer Knowledge 15 questions (15 minutes). Session II: a skill test for Data Entry Operators (15 minutes) or a typing test for LDC/JSA (10 minutes).', hi: 'सत्र I: गणितीय क्षमता 30 और रीज़निंग 30 प्रश्न; अंग्रेज़ी भाषा और बोध 40 और सामान्य जागरूकता 20 प्रश्न; कंप्यूटर ज्ञान 15 प्रश्न (15 मिनट)। सत्र II: डेटा एंट्री ऑपरेटर के लिए कौशल परीक्षा (15 मिनट) या LDC/JSA के लिए टाइपिंग टेस्ट (10 मिनट)।' },
      ref: { en: 'SATHEE CHSL exam pattern page, Tier-II table', hi: 'SATHEE CHSL परीक्षा पैटर्न पेज, टियर-II तालिका' },
      url: pattern,
    },
    {
      label: { en: 'Age (2025 notice)', hi: 'आयु (2025 की अधिसूचना)' },
      value: { en: '18 to 27 years on 01-01-2026 (born not before 02-01-1999 and not later than 01-01-2008).', hi: '01-01-2026 को 18 से 27 वर्ष (जन्म 02-01-1999 से पहले नहीं और 01-01-2008 के बाद नहीं)।' },
      ref: { en: 'SATHEE CHSL eligibility page', hi: 'SATHEE CHSL पात्रता पेज' },
      url: eligibility,
    },
  ],
  pay: [
    {
      label: { en: 'Lower Division Clerk / Junior Secretariat Assistant', hi: 'लोअर डिवीज़न क्लर्क / जूनियर सचिवालय सहायक' },
      value: { en: 'Pay Level-2 (Rs. 19,900-63,200)', hi: 'वेतन स्तर-2 (रु. 19,900-63,200)' },
      ref: { en: 'SATHEE CHSL about the exam page (2024 notice)', hi: 'SATHEE CHSL परीक्षा परिचय पेज (2024 की अधिसूचना)' },
      url: about,
    },
    {
      label: { en: 'Data Entry Operator', hi: 'डेटा एंट्री ऑपरेटर' },
      value: { en: 'Pay Level-4 (Rs. 25,500-81,100) and Level-5 (Rs. 29,200-92,300)', hi: 'वेतन स्तर-4 (रु. 25,500-81,100) और स्तर-5 (रु. 29,200-92,300)' },
      ref: { en: 'SATHEE CHSL about the exam page (2024 notice)', hi: 'SATHEE CHSL परीक्षा परिचय पेज (2024 की अधिसूचना)' },
      url: about,
    },
    {
      label: { en: 'Data Entry Operator, Grade A', hi: 'डेटा एंट्री ऑपरेटर, ग्रेड A' },
      value: { en: 'Pay Level-4 (Rs. 25,500-81,100)', hi: 'वेतन स्तर-4 (रु. 25,500-81,100)' },
      ref: { en: 'SATHEE CHSL about the exam page (2024 notice)', hi: 'SATHEE CHSL परीक्षा परिचय पेज (2024 की अधिसूचना)' },
      url: about,
    },
  ],
  notConfirmed: {
    en: [
      'Whether a wrong answer loses marks in Tier-I or Tier-II: the pattern page we could read does not say, and the SSC website could not be reached to read the notice.',
      'Marks in Tier-II: the pattern page lists them in a way that does not clearly show marks per question.',
      'Education needed for each post, and the pay of each post in the 2025 notice (the pay shown is from the 2024 notice).',
    ],
    hi: [
      'टियर-I या टियर-II में गलत उत्तर पर अंक कटते हैं या नहीं: जो पैटर्न पेज हम पढ़ पाए उसमें यह नहीं लिखा, और विज्ञप्ति पढ़ने के लिए SSC की वेबसाइट नहीं खुल सकी।',
      'टियर-II के अंक: पैटर्न पेज पर ये इस तरह लिखे हैं कि हर प्रश्न के अंक साफ़ नहीं होते।',
      'हर पद के लिए ज़रूरी शिक्षा, और 2025 की अधिसूचना में हर पद का वेतन (दिखाया गया वेतन 2024 की अधिसूचना से है)।',
    ],
  },
  syllabus: [
    {
      name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' },
      topics: {
        en: ['Spot the error', 'Fill in the blanks', 'Synonyms / homonyms', 'Antonyms', 'Spellings / detecting mis-spelt words', 'Idioms and phrases', 'One word substitution', 'Improvement of sentences', 'Active / passive voice of verbs', 'Conversion into direct / indirect narration', 'Shuffling of sentence parts', 'Shuffling of sentences in a passage', 'Cloze passage', 'Comprehension passage'],
        hi: ['त्रुटि पहचानना', 'रिक्त स्थान भरना', 'समानार्थी / समध्वनि शब्द', 'विलोम शब्द', 'वर्तनी / गलत वर्तनी वाले शब्द पहचानना', 'मुहावरे और वाक्यांश', 'अनेक शब्दों के लिए एक शब्द', 'वाक्य सुधार', 'क्रिया का कर्तृवाच्य / कर्मवाच्य', 'प्रत्यक्ष / अप्रत्यक्ष कथन में बदलना', 'वाक्य के भागों को क्रम में लगाना', 'अनुच्छेद में वाक्यों को क्रम में लगाना', 'क्लोज़ पैसेज', 'बोध (कॉम्प्रिहेंशन) पैसेज'],
      },
    },
    {
      name: { en: 'General Intelligence', hi: 'सामान्य बुद्धि' },
      topics: {
        en: ['Verbal and non-verbal questions', 'Semantic, symbolic/number and figural analogy', 'Semantic, symbolic/number and figural classification', 'Semantic, number and figural series', 'Symbolic and numerical operations', 'Trends', 'Space orientation', 'Venn diagrams', 'Drawing inferences', 'Punched hole / pattern folding and unfolding', 'Figural pattern folding and completion', 'Embedded figures', 'Critical thinking, problem solving, emotional intelligence, social intelligence', 'Word building', 'Coding and decoding'],
        hi: ['शाब्दिक और अशाब्दिक प्रश्न', 'शाब्दिक, प्रतीक/संख्या और आकृति सादृश्य', 'शाब्दिक, प्रतीक/संख्या और आकृति वर्गीकरण', 'शाब्दिक, संख्या और आकृति श्रृंखला', 'प्रतीक और संख्यात्मक संक्रियाएँ', 'प्रवृत्तियाँ (ट्रेंड्स)', 'दिशा-स्थिति', 'वेन आरेख', 'निष्कर्ष निकालना', 'छेद वाले कागज़ / पैटर्न मोड़ना और खोलना', 'आकृति पैटर्न मोड़ना और पूरा करना', 'अंतर्निहित आकृतियाँ', 'आलोचनात्मक सोच, समस्या समाधान, भावनात्मक बुद्धि, सामाजिक बुद्धि', 'शब्द निर्माण', 'कोडिंग और डिकोडिंग'],
      },
    },
    {
      name: { en: 'Quantitative Aptitude', hi: 'मात्रात्मक योग्यता' },
      topics: {
        en: ['Number systems: whole numbers, decimals, fractions, relationship between numbers', 'Percentages, ratio and proportion, square roots, averages', 'Interest (simple and compound), profit and loss, discount, partnership business', 'Mixture and alligation, time and distance, time and work', 'Algebra: basic identities, elementary surds, graphs of linear equations', 'Geometry: centres of a triangle, congruence and similarity, circle, chords and tangents', 'Mensuration: triangle, quadrilaterals, regular polygons, circle, prism, cone, cylinder, sphere, hemisphere, cuboid, pyramid', 'Trigonometry: ratios, complementary angles, heights and distances, standard identities', 'Statistical charts: tables, histogram, frequency polygon, bar diagram, pie chart'],
        hi: ['संख्या पद्धति: पूर्ण संख्याएँ, दशमलव, भिन्न, संख्याओं के बीच संबंध', 'प्रतिशत, अनुपात और समानुपात, वर्गमूल, औसत', 'ब्याज (साधारण और चक्रवृद्धि), लाभ और हानि, छूट, साझेदारी व्यवसाय', 'मिश्रण और एलिगेशन, समय और दूरी, समय और कार्य', 'बीजगणित: मूल सर्वसमिकाएँ, प्रारंभिक करणी, रैखिक समीकरणों के ग्राफ़', 'ज्यामिति: त्रिभुज के केंद्र, सर्वांगसमता और समरूपता, वृत्त, जीवा और स्पर्श रेखाएँ', 'क्षेत्रमिति: त्रिभुज, चतुर्भुज, सम बहुभुज, वृत्त, प्रिज़्म, शंकु, बेलन, गोला, अर्धगोला, घनाभ, पिरामिड', 'त्रिकोणमिति: अनुपात, पूरक कोण, ऊँचाई और दूरी, मानक सर्वसमिकाएँ', 'सांख्यिकीय चार्ट: तालिका, आयतचित्र, बारंबारता बहुभुज, दंड आरेख, पाई चार्ट'],
      },
    },
    {
      name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
      topics: {
        en: ['Awareness of the environment around you and its application to society', 'Current events', 'Everyday science', 'India and its neighbouring countries: history, culture, geography, economic scene, general policy and scientific research'],
        hi: ['आसपास के वातावरण की जानकारी और समाज में उसका उपयोग', 'समसामयिक घटनाएँ', 'रोज़मर्रा का विज्ञान', 'भारत और उसके पड़ोसी देश: इतिहास, संस्कृति, भूगोल, आर्थिक परिदृश्य, सामान्य नीति और वैज्ञानिक अनुसंधान'],
      },
    },
  ],
  syllabusSource: { name: 'SATHEE (IIT Kanpur), SSC CHSL syllabus, from the SSC CHSL 2025 notice', url: syllabusUrl },
  intro: {
    en: [
      'SSC CHSL (Combined Higher Secondary Level) is the Staff Selection Commission\'s 10+2 level exam, for posts such as Lower Division Clerk, Junior Secretariat Assistant and Data Entry Operator.',
      'Tier-I has 100 questions in four parts of 25 each (English, General Intelligence, Quantitative Aptitude and General Awareness), 200 marks in 60 minutes. Tier-II adds a longer paper and a typing or data entry skill test.',
    ],
    hi: [
      'SSC CHSL (संयुक्त उच्चतर माध्यमिक स्तरीय परीक्षा) कर्मचारी चयन आयोग की 10+2 स्तर की परीक्षा है, जिससे लोअर डिवीज़न क्लर्क, जूनियर सचिवालय सहायक और डेटा एंट्री ऑपरेटर जैसे पद भरे जाते हैं।',
      'टियर-I में चार भागों के 25-25 करके 100 प्रश्न होते हैं (अंग्रेज़ी, सामान्य बुद्धि, मात्रात्मक योग्यता और सामान्य जागरूकता), 60 मिनट में 200 अंक। टियर-II में एक लंबा पेपर और टाइपिंग या डेटा एंट्री कौशल परीक्षा होती है।',
    ],
  },
  prepTips: {
    en: [
      'Tier-I gives 36 seconds a question on average (100 questions in 60 minutes), so practise timed sets.',
      'The English syllabus is long and exact: work through each listed topic, from error spotting to cloze passages.',
      'Start typing practice early if you want an LDC/JSA or Data Entry Operator post, because Tier-II has a skill or typing test.',
    ],
    hi: [
      'टियर-I में औसतन 36 सेकंड प्रति प्रश्न मिलते हैं (60 मिनट में 100 प्रश्न), इसलिए टाइमर लगाकर सेट हल करें।',
      'अंग्रेज़ी का पाठ्यक्रम लंबा और साफ़ है: त्रुटि पहचान से क्लोज़ पैसेज तक हर लिखे विषय का अभ्यास करें।',
      'अगर LDC/JSA या डेटा एंट्री ऑपरेटर पद चाहिए तो टाइपिंग का अभ्यास जल्दी शुरू करें, क्योंकि टियर-II में कौशल या टाइपिंग टेस्ट होता है।',
    ],
  },
};
