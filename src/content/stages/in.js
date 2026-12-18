// Later exam stages (India): RRB NTPC CBT 2, read from the official notice CEN 05/2024 (NTPC Graduate). Kept out of exams/ so it is not a separate exam.
const notice = 'https://rrbahmedabad.gov.in/wp-content/uploads/2024/09/CEN-05-2024-NTPC-Graduate_a11y.pdf';
const ref = (para) => ({ en: `CEN 05/2024, para ${para}`, hi: `CEN 05/2024, पैरा ${para}` });

export default [
  {
    // Its own id, so saved mock scores never mix with the CBT 1 mock tests of 'rrb-ntpc'.
    id: 'rrb-ntpc-cbt-2',
    exam: 'rrb-ntpc',
    stage: 'cbt-2',
    country: 'in',
    // Practice sets listed for 'rrb-ntpc' with "stage": "cbt-2" make this stage's pool.
    setsFrom: ['rrb-ntpc'],
    name: { en: 'RRB NTPC CBT 2', hi: 'RRB NTPC CBT 2' },
    short: { en: 'CBT 2', hi: 'CBT 2' },
    fullName: { en: 'RRB NTPC (Graduate posts), second stage computer based test (CBT 2)', hi: 'RRB NTPC (स्नातक पद), दूसरा चरण कंप्यूटर आधारित टेस्ट (CBT 2)' },
    minutes: 90,
    // Eligible PwBD candidates who use a scribe (para 13.2.1). Shown as text only; the mock uses the standard time.
    pwbdMinutes: 120,
    marksPerQuestion: 1,
    negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
    mocks: [1],
    sections: [
      { subject: 'awareness', bank: ['awareness'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 50 },
      { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 35 },
      { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 35 },
    ],
    // The first stage as the same notice gives it (para 13.1), for the comparison table.
    cbt1: { short: { en: 'CBT 1', hi: 'CBT 1' }, minutes: 90, questions: [40, 30, 30], negative: { en: '−1/3 mark', hi: '−1/3 अंक' }, ref: ref('13.1') },
    patternRef: ref('13.2.1'),
    source: { name: 'Railway Recruitment Boards, CEN No. 05/2024 (NTPC Graduate), para 13.2.1', url: notice },
    noticeDate: '2024-09-13',
    lastChecked: '2026-12-18',
    facts: [
      { label: { en: 'Who sits CBT 2', hi: 'CBT 2 कौन देता है' }, value: { en: 'Candidates shortlisted on their normalised CBT 1 marks, 15 times the community-wise vacancies of each post', hi: 'CBT 1 के सामान्यीकृत अंकों के आधार पर चुने गए उम्मीदवार, हर पद की समुदाय-वार रिक्तियों के 15 गुना' }, ref: ref('13.2'), url: notice },
      { label: { en: 'Time for PwBD with scribe', hi: 'स्क्राइब वाले PwBD के लिए समय' }, value: { en: '120 minutes for eligible PwBD candidates who use a scribe', hi: 'स्क्राइब लेने वाले पात्र PwBD उम्मीदवारों के लिए 120 मिनट' }, ref: ref('13.2.1'), url: notice },
      { label: { en: 'Minimum marks to qualify', hi: 'न्यूनतम योग्यता अंक' }, value: { en: 'UR 40%, EWS 40%, OBC (non creamy layer) 30%, SC 30%, ST 25%; may be lowered by 2 marks for PwBD if not enough candidates qualify', hi: 'UR 40%, EWS 40%, OBC (नॉन क्रीमी लेयर) 30%, SC 30%, ST 25%; पर्याप्त उम्मीदवार न हों तो PwBD के लिए 2 अंक तक छूट हो सकती है' }, ref: ref('13.2.2'), url: notice },
      { label: { en: 'Station Master', hi: 'स्टेशन मास्टर' }, value: { en: 'Computer based aptitude test (CBAT) for 8 times the vacancies; final merit is 70% CBT 2 and 30% CBAT', hi: '8 गुना उम्मीदवारों का कंप्यूटर आधारित एप्टीट्यूड टेस्ट (CBAT); अंतिम मेरिट में CBT 2 का 70% और CBAT का 30%' }, ref: ref('13.3'), url: notice },
      { label: { en: 'Clerk cum typist posts', hi: 'क्लर्क कम टाइपिस्ट पद' }, value: { en: 'Typing skill test for 8 times the vacancies; it only qualifies, merit is by CBT 2 marks', hi: '8 गुना उम्मीदवारों का टाइपिंग टेस्ट; यह केवल क्वालीफाइंग है, मेरिट CBT 2 के अंकों से' }, ref: ref('13.4'), url: notice },
      { label: { en: 'Goods Train Manager and Chief Commercial cum Ticket Supervisor', hi: 'गुड्स ट्रेन मैनेजर और चीफ कमर्शियल कम टिकट सुपरवाइज़र' }, value: { en: 'No skill test; merit is by normalised CBT 2 marks', hi: 'कोई स्किल टेस्ट नहीं; मेरिट CBT 2 के सामान्यीकृत अंकों से' }, ref: ref('13.5'), url: notice },
    ],
    syllabus: [
      {
        name: { en: 'Mathematics', hi: 'गणित' },
        topics: {
          en: ['Number system', 'Decimals', 'Fractions', 'LCM and HCF', 'Ratio and proportion', 'Percentage', 'Mensuration', 'Time and work', 'Time and distance', 'Simple and compound interest', 'Profit and loss', 'Elementary algebra', 'Geometry and trigonometry', 'Elementary statistics'],
          hi: ['संख्या पद्धति', 'दशमलव', 'भिन्न', 'LCM और HCF', 'अनुपात और समानुपात', 'प्रतिशत', 'क्षेत्रमिति', 'समय और कार्य', 'समय और दूरी', 'साधारण और चक्रवृद्धि ब्याज', 'लाभ और हानि', 'प्रारंभिक बीजगणित', 'ज्यामिति और त्रिकोणमिति', 'प्रारंभिक सांख्यिकी'],
        },
      },
      {
        name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' },
        topics: {
          en: ['Analogies', 'Number and alphabet series', 'Coding and decoding', 'Mathematical operations', 'Similarities and differences', 'Relationships', 'Analytical reasoning', 'Syllogism', 'Jumbling', 'Venn diagrams', 'Puzzles', 'Data sufficiency', 'Statement and conclusion', 'Statement and course of action', 'Decision making', 'Maps', 'Interpretation of graphs'],
          hi: ['सादृश्यता (एनालॉजी)', 'संख्या और वर्णमाला श्रृंखला', 'कोडिंग और डिकोडिंग', 'गणितीय संक्रियाएँ', 'समानताएँ और अंतर', 'संबंध', 'विश्लेषणात्मक तर्क', 'न्याय निगमन (सिलोजिज़्म)', 'जंबलिंग', 'वेन आरेख', 'पहेली', 'आँकड़ों की पर्याप्तता', 'कथन और निष्कर्ष', 'कथन और कार्यवाही', 'निर्णय लेना', 'मानचित्र', 'ग्राफ़ की व्याख्या'],
        },
      },
      {
        name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
        topics: {
          en: ['Current events of national and international importance', 'Games and sports', 'Art and culture of India', 'Indian literature', 'Monuments and places of India', 'General science and life science (up to class 10 CBSE)', 'History of India and the freedom struggle', 'Physical, social and economic geography of India and the world', 'Indian polity and governance', 'Scientific and technological developments, including the space and nuclear programmes of India', 'UN and other world organisations', 'Environmental issues of India and the world', 'Basics of computers and computer applications', 'Common abbreviations', 'Transport systems in India', 'Indian economy', 'Famous personalities of India and the world', 'Flagship government programmes', 'Flora and fauna of India', 'Important government and public sector organisations of India'],
          hi: ['राष्ट्रीय और अंतरराष्ट्रीय महत्व की घटनाएँ', 'खेल', 'भारत की कला और संस्कृति', 'भारतीय साहित्य', 'भारत के स्मारक और स्थान', 'सामान्य विज्ञान और जीव विज्ञान (कक्षा 10 CBSE तक)', 'भारत का इतिहास और स्वतंत्रता संग्राम', 'भारत और विश्व का भौतिक, सामाजिक और आर्थिक भूगोल', 'भारतीय राजव्यवस्था और शासन', 'वैज्ञानिक और तकनीकी विकास, भारत के अंतरिक्ष और परमाणु कार्यक्रम सहित', 'संयुक्त राष्ट्र और अन्य विश्व संगठन', 'भारत और विश्व के पर्यावरण से जुड़े मुद्दे', 'कंप्यूटर और उसके उपयोग की बुनियादी बातें', 'आम संक्षिप्त रूप', 'भारत की परिवहन प्रणालियाँ', 'भारतीय अर्थव्यवस्था', 'भारत और विश्व के प्रसिद्ध व्यक्ति', 'सरकार की प्रमुख योजनाएँ', 'भारत की वनस्पति और जीव-जंतु', 'भारत के महत्वपूर्ण सरकारी और सार्वजनिक क्षेत्र के संगठन'],
        },
      },
    ],
    notConfirmed: {
      en: [
        'We read the CBT 2 pattern in CEN 05/2024 (graduate posts). The newer graduate notice (CEN 06/2025) and the undergraduate notices could not be opened from our side, so check the notice of your own cycle before the exam.',
        'The notice does not give the CBT 2 date of any later cycle; your regional RRB website posts it.',
      ],
      hi: [
        'हमने CBT 2 का पैटर्न CEN 05/2024 (स्नातक पद) में पढ़ा है। नई स्नातक अधिसूचना (CEN 06/2025) और 12वीं स्तर की अधिसूचनाएँ हमारी ओर से नहीं खुल सकीं, इसलिए परीक्षा से पहले अपनी भर्ती की अधिसूचना ज़रूर देखें।',
        'अधिसूचना में किसी बाद की भर्ती की CBT 2 तिथि नहीं है; यह आपके क्षेत्र की RRB वेबसाइट पर आती है।',
      ],
    },
    intro: {
      en: [
        'CBT 2 is the second computer based test of RRB NTPC. Only candidates shortlisted on their CBT 1 marks sit it, and unlike CBT 1 its marks decide your rank for the post.',
        'It has 120 questions in 90 minutes: 50 general awareness, 35 maths and 35 reasoning, each worth 1 mark, with one third of a mark cut for each wrong answer.',
      ],
      hi: [
        'CBT 2 RRB NTPC का दूसरा कंप्यूटर आधारित टेस्ट है। इसे केवल वे उम्मीदवार देते हैं जो CBT 1 के अंकों से चुने गए हों, और CBT 1 के उलट इसके अंक पद के लिए आपकी रैंक तय करते हैं।',
        'इसमें 90 मिनट में 120 प्रश्न होते हैं: 50 सामान्य जागरूकता, 35 गणित और 35 रीज़निंग, हर प्रश्न 1 अंक का, और हर गलत उत्तर पर एक-तिहाई अंक कटता है।',
      ],
    },
    prepTips: {
      en: [
        'CBT 2 gives 20 more questions in the same 90 minutes, so you get about 45 seconds a question instead of 54. Practise at that speed.',
        'General awareness grows to 50 questions. Revise polity, history, geography and science weekly, and read current affairs every day.',
        'Maths and reasoning go deeper: data sufficiency, statement and course of action, statistics and trigonometry are on the CBT 2 list. Do the harder sets first.',
      ],
      hi: [
        'CBT 2 में उन्हीं 90 मिनट में 20 प्रश्न ज़्यादा हैं, यानी हर प्रश्न को 54 की जगह लगभग 45 सेकंड मिलते हैं। इसी रफ़्तार से अभ्यास करें।',
        'सामान्य जागरूकता 50 प्रश्नों की हो जाती है। राजव्यवस्था, इतिहास, भूगोल और विज्ञान हर हफ़्ते दोहराएँ, और रोज़ करंट अफ़ेयर्स पढ़ें।',
        'गणित और रीज़निंग गहरे होते हैं: आँकड़ों की पर्याप्तता, कथन और कार्यवाही, सांख्यिकी और त्रिकोणमिति CBT 2 की सूची में हैं। पहले कठिन सेट करें।',
      ],
    },
  },
];
