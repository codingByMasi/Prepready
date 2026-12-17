// Exam pack: SSC CGL (Combined Graduate Level) Tier-I computer based exam, with Tier-II described in facts, from the SSC CGL 2026 notice.
const notice = 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/Notice_of_adv_cgl_2026.pdf';
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-cgl/ssc-details/syllabus-of-exam';

export default {
  id: 'ssc-cgl',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC CGL', hi: 'SSC CGL' },
  fullName: { en: 'SSC Combined Graduate Level Examination (CGL), Tier-I', hi: 'SSC संयुक्त स्नातक स्तरीय परीक्षा (CGL), टियर-I' },
  minutes: 60,
  marksPerQuestion: 2,
  negative: { value: 0.5, label: { en: '−0.50 mark', hi: '−0.50 अंक' } },
  sections: [
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 25 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 25 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude', hi: 'मात्रात्मक योग्यता' }, questions: 25 },
    { subject: 'english', name: { en: 'English Comprehension', hi: 'अंग्रेज़ी बोध' }, questions: 25 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SSC, Combined Graduate Level Examination, 2026 notice, para 13.8 and 13.9', url: notice },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Tier-I (2026 notice)', hi: 'टियर-I (2026 की अधिसूचना)' },
      value: { en: '100 questions in 4 subjects of 25 each, 50 marks per subject, 1 hour with a sectional timer of 15 minutes for each subject (scribe candidates: 1 hour 20 minutes, 20 minutes per subject). 0.50 mark is cut for each wrong answer. Tier-I is only for shortlisting.', hi: '4 विषयों में 25-25 करके 100 प्रश्न, हर विषय 50 अंक, 1 घंटा, हर विषय का अलग 15 मिनट का टाइमर (स्क्राइब वाले उम्मीदवार: 1 घंटा 20 मिनट, हर विषय 20 मिनट)। हर गलत उत्तर पर 0.50 अंक कटता है। टियर-I केवल छँटाई (शॉर्टलिस्ट) के लिए है।' },
      ref: { en: '2026 notice, para 13.8', hi: '2026 की अधिसूचना, पैरा 13.8' },
      url: notice,
    },
    {
      label: { en: 'Tier-II, Paper-I (all posts)', hi: 'टियर-II, पेपर-I (सभी पदों के लिए)' },
      value: { en: 'Section I: Mathematical Abilities 30 and Reasoning and General Intelligence 30 questions (180 marks), 1 hour, 30 minutes for each subject. Section II: English Language and Comprehension 45 and General Awareness 25 questions (210 marks), 1 hour, 40 minutes for English and 20 for General Awareness. Section III: Computer Knowledge 20 questions (60 marks, 15 minutes, qualifying). Section IV: a 15-minute Data Entry Speed Test (qualifying). 3 marks a question; 1 mark is cut for each wrong answer in Sections I, II and III.', hi: 'खंड I: गणितीय क्षमता 30 और रीज़निंग व सामान्य बुद्धि 30 प्रश्न (180 अंक), 1 घंटा, हर विषय 30 मिनट। खंड II: अंग्रेज़ी भाषा और बोध 45 और सामान्य जागरूकता 25 प्रश्न (210 अंक), 1 घंटा, अंग्रेज़ी 40 मिनट और सामान्य जागरूकता 20 मिनट। खंड III: कंप्यूटर ज्ञान 20 प्रश्न (60 अंक, 15 मिनट, केवल क्वालिफ़ाइंग)। खंड IV: 15 मिनट का डेटा एंट्री स्पीड टेस्ट (केवल क्वालिफ़ाइंग)। हर प्रश्न 3 अंक का; खंड I, II और III में हर गलत उत्तर पर 1 अंक कटता है।' },
      ref: { en: '2026 notice, para 13.9 and 13.9.8', hi: '2026 की अधिसूचना, पैरा 13.9 और 13.9.8' },
      url: notice,
    },
    {
      label: { en: 'Tier-II, Paper-II and Paper-III', hi: 'टियर-II, पेपर-II और पेपर-III' },
      value: { en: 'Paper-II Statistics: 100 questions, 200 marks, 2 hours, only for candidates shortlisted for Junior Statistical Officer or Statistical Investigator Grade-II. Paper-III General Studies (Finance and Economics), new in 2026: 100 questions, 200 marks, 2 hours, only for candidates shortlisted for Assistant Audit Officer or Assistant Accounts Officer. 0.50 mark is cut for each wrong answer in both.', hi: 'पेपर-II सांख्यिकी: 100 प्रश्न, 200 अंक, 2 घंटे, केवल जूनियर सांख्यिकी अधिकारी या सांख्यिकी अन्वेषक ग्रेड-II के लिए चुने गए उम्मीदवारों के लिए। पेपर-III सामान्य अध्ययन (वित्त और अर्थशास्त्र), 2026 में नया: 100 प्रश्न, 200 अंक, 2 घंटे, केवल सहायक लेखा परीक्षा अधिकारी या सहायक लेखा अधिकारी के लिए चुने गए उम्मीदवारों के लिए। दोनों में हर गलत उत्तर पर 0.50 अंक कटता है।' },
      ref: { en: '2026 notice, para 13.9.3 and 13.9.8', hi: '2026 की अधिसूचना, पैरा 13.9.3 और 13.9.8' },
      url: notice,
    },
    {
      label: { en: 'Final merit', hi: 'अंतिम मेरिट' },
      value: { en: 'Made from the Tier-II exam only.', hi: 'केवल टियर-II परीक्षा के आधार पर बनती है।' },
      ref: { en: '2026 notice, para 16.10', hi: '2026 की अधिसूचना, पैरा 16.10' },
      url: notice,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की अधिसूचना)' },
      value: { en: 'Counted on 01-08-2026. Each post has one of these limits: 18 to 27 years (born 02-08-1999 to 01-08-2008), 20 to 30 (born 02-08-1996 to 01-08-2006), 18 to 30 (born 02-08-1996 to 01-08-2008) or 18 to 32 (born 02-08-1994 to 01-08-2008). SC/ST get 5 years and OBC 3 years of upper age relaxation.', hi: '01-08-2026 को गिनी गई। हर पद की सीमा इनमें से एक है: 18 से 27 वर्ष (जन्म 02-08-1999 से 01-08-2008), 20 से 30 (जन्म 02-08-1996 से 01-08-2006), 18 से 30 (जन्म 02-08-1996 से 01-08-2008) या 18 से 32 (जन्म 02-08-1994 से 01-08-2008)। ऊपरी आयु में SC/ST को 5 वर्ष और OBC को 3 वर्ष की छूट है।' },
      ref: { en: '2026 notice, para 5.1 and 5.2', hi: '2026 की अधिसूचना, पैरा 5.1 और 5.2' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: "Bachelor's degree from a recognized university, held by 01-08-2026, for most posts. Junior Statistical Officer and Statistical Investigator Grade-II have extra subject conditions given in the notice.", hi: 'ज़्यादातर पदों के लिए किसी मान्यता प्राप्त विश्वविद्यालय से स्नातक डिग्री, 01-08-2026 तक। जूनियर सांख्यिकी अधिकारी और सांख्यिकी अन्वेषक ग्रेड-II के लिए विषय की अतिरिक्त शर्तें अधिसूचना में दी गई हैं।' },
      ref: { en: '2026 notice, para 8.4.1 and 8.5', hi: '2026 की अधिसूचना, पैरा 8.4.1 और 8.5' },
      url: notice,
    },
    {
      label: { en: 'Vacancies (2026 notice)', hi: 'रिक्तियाँ (2026 की अधिसूचना)' },
      value: { en: 'About 12,256, a tentative number that can change.', hi: 'लगभग 12,256, यह अस्थायी संख्या है जो बदल सकती है।' },
      ref: { en: '2026 notice, para 3.1', hi: '2026 की अधिसूचना, पैरा 3.1' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'Posts in this exam', hi: 'इस परीक्षा के पद' },
      value: { en: 'Pay Level-4 to Level-8. For example, Assistant Audit Officer is Level-8 (Rs 47,600 to 1,51,100) and Postal Assistant or Sorting Assistant is Level-4 (Rs 25,500 to 81,100). Each post\'s level is in the post table of the notice.', hi: 'वेतन स्तर-4 से स्तर-8। उदाहरण: सहायक लेखा परीक्षा अधिकारी स्तर-8 (₹47,600 से ₹1,51,100) और डाक सहायक या छँटाई सहायक स्तर-4 (₹25,500 से ₹81,100)। हर पद का स्तर अधिसूचना की पद तालिका में है।' },
      ref: { en: '2026 notice, post table', hi: '2026 की अधिसूचना, पद तालिका' },
      url: notice,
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
      name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
      topics: {
        en: ['General awareness', 'India and its neighbouring countries: history, culture, geography, economic scene, general policy and scientific research'],
        hi: ['सामान्य जागरूकता', 'भारत और उसके पड़ोसी देश: इतिहास, संस्कृति, भूगोल, आर्थिक परिदृश्य, सामान्य नीति और वैज्ञानिक अनुसंधान'],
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
  syllabusSource: { name: 'SATHEE (IIT Kanpur), SSC CGL syllabus, from the SSC CGL 2025 notice', url: syllabusUrl },
  intro: {
    en: [
      'SSC CGL (Combined Graduate Level) is the Staff Selection Commission exam for graduates. Tier-I has 100 questions in four subjects of 25 each, 2 marks a question, 200 marks in 60 minutes, with 15 minutes for each subject in the 2026 notice. A wrong answer costs 0.50 marks.',
      'Tier-II decides the final merit: maths, reasoning, English, general awareness and computer knowledge, plus a data entry speed test. A statistics paper is only for Junior Statistical Officer and Statistical Investigator Grade-II candidates, and a finance and economics paper only for Assistant Audit Officer and Assistant Accounts Officer candidates.',
    ],
    hi: [
      'SSC CGL (संयुक्त स्नातक स्तरीय परीक्षा) स्नातकों के लिए कर्मचारी चयन आयोग की परीक्षा है। टियर-I में चार विषयों के 25-25 करके 100 प्रश्न होते हैं, हर प्रश्न 2 अंक का, 60 मिनट में कुल 200 अंक, और 2026 की अधिसूचना में हर विषय के लिए 15 मिनट। हर गलत उत्तर पर 0.50 अंक कटता है।',
      'अंतिम मेरिट टियर-II से बनती है: गणित, रीज़निंग, अंग्रेज़ी, सामान्य जागरूकता और कंप्यूटर ज्ञान, साथ में डेटा एंट्री स्पीड टेस्ट। सांख्यिकी का पेपर केवल जूनियर सांख्यिकी अधिकारी और सांख्यिकी अन्वेषक ग्रेड-II के उम्मीदवारों के लिए है, और वित्त व अर्थशास्त्र का पेपर केवल सहायक लेखा परीक्षा अधिकारी और सहायक लेखा अधिकारी के उम्मीदवारों के लिए।',
    ],
  },
  prepTips: {
    en: [
      'Tier-I gives 15 minutes for each subject (36 seconds a question), and you cannot move time from one subject to another, so practise each subject on its own timer.',
      'A wrong answer costs a quarter of a question\'s marks (0.50 of 2), so a guess is worth taking when you can rule out even one option.',
      'Quantitative Aptitude covers geometry, mensuration, trigonometry and charts as well as arithmetic: do not skip them.',
      'Read English daily: Tier-II has 45 English questions, the biggest single part of Paper-I.',
    ],
    hi: [
      'टियर-I में हर विषय के लिए 15 मिनट मिलते हैं (36 सेकंड प्रति प्रश्न), और एक विषय का समय दूसरे में नहीं जाता, इसलिए हर विषय अलग टाइमर से अभ्यास करें।',
      'गलत उत्तर पर प्रश्न के अंकों का चौथाई कटता है (2 में से 0.50), इसलिए अगर एक भी विकल्प हटा सकें तो प्रश्न करना फ़ायदेमंद है।',
      'मात्रात्मक योग्यता में अंकगणित के साथ ज्यामिति, क्षेत्रमिति, त्रिकोणमिति और चार्ट भी हैं: इन्हें न छोड़ें।',
      'रोज़ अंग्रेज़ी पढ़ें: टियर-II में अंग्रेज़ी के 45 प्रश्न हैं, जो पेपर-I का सबसे बड़ा हिस्सा है।',
    ],
  },
};
