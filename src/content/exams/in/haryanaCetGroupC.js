// Exam pack: Haryana CET (Common Eligibility Test) for Group C posts, from the HSSC notices we could read.
const cet2025 = 'https://hssc.gov.in/cet_c/CET-012025.pdf';
const phase2 = 'https://hssc.gov.in/file/ac1f23cd-99c4-13a6-819c-32aaa1600063/advertisements';

export default {
  id: 'haryana-cet-group-c',
  country: 'in',
  group: 'state',
  state: 'haryana',
  name: { en: 'Haryana CET Group C', hi: 'हरियाणा CET ग्रुप C' },
  fullName: { en: 'Haryana Common Eligibility Test (CET) for Group C posts, by HSSC', hi: 'हरियाणा ग्रुप C पदों के लिए सामान्य पात्रता परीक्षा (CET), HSSC द्वारा' },
  // Per-subject question counts are not given in the notice (only a 75% / 25% weightage), so there is no mock test.
  patternConfirmed: false,
  minutes: 105,
  marksPerQuestion: 1,
  totalQuestions: 100,
  totalMarks: 100,
  negative: { value: null, label: { en: 'no mark cut for a wrong answer; 1 mark cut for each question left unattempted (see notes below)', hi: 'गलत उत्तर पर अंक नहीं कटता; छोड़े गए हर प्रश्न पर 1 अंक कटता है (नीचे नोट देखें)' } },
  sections: [
    { subject: 'awareness', name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: null },
    { subject: 'reasoning', name: { en: 'Reasoning', hi: 'रीज़निंग' }, questions: null },
    { subject: 'maths', name: { en: 'Quantitative Ability', hi: 'मात्रात्मक योग्यता' }, questions: null },
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: null },
    { subject: 'hindi', name: { en: 'Hindi Language', hi: 'हिंदी भाषा' }, questions: null },
    // There is no computer bank; the site keeps computer basics under general awareness.
    { subject: 'awareness', name: { en: 'Computer Knowledge', hi: 'कंप्यूटर ज्ञान' }, questions: null },
    { subject: 'awareness', name: { en: 'General Knowledge of Haryana (25% weightage)', hi: 'हरियाणा का सामान्य ज्ञान (25% वेटेज)' }, questions: null },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'HSSC, CET Advt. No. 01/2025 (Group C), Chapter 3 and Appendix A', url: cet2025 },
  official: { name: { en: 'Haryana Staff Selection Commission, hssc.gov.in', hi: 'हरियाणा कर्मचारी चयन आयोग, hssc.gov.in' }, url: 'https://hssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'The paper (2025 notice)', hi: 'प्रश्नपत्र (2025 की विज्ञप्ति)' },
      value: { en: '100 multiple-choice questions, 100 marks, 1 hour 45 minutes. Offline OMR paper in English and Hindi. Questions at 10+2 level, except Hindi and English, which are at Matric level.', hi: '100 बहुविकल्पीय प्रश्न, 100 अंक, 1 घंटा 45 मिनट। अंग्रेज़ी और हिंदी में ऑफ़लाइन OMR प्रश्नपत्र। प्रश्न 10+2 स्तर के, सिवाय हिंदी और अंग्रेज़ी के, जो मैट्रिक स्तर के हैं।' },
      ref: { en: 'CET Advt. 01/2025, Chapter 3.1 to 3.3', hi: 'CET विज्ञापन 01/2025, अध्याय 3.1 से 3.3' },
      url: cet2025,
    },
    {
      label: { en: 'Weightage', hi: 'वेटेज' },
      value: { en: '75% for General Awareness, Reasoning, Quantitative Ability, English, Hindi and Computer Knowledge together; 25% for General Knowledge of Haryana.', hi: 'सामान्य जागरूकता, रीज़निंग, मात्रात्मक योग्यता, अंग्रेज़ी, हिंदी और कंप्यूटर ज्ञान को मिलाकर 75%; हरियाणा के सामान्य ज्ञान को 25%।' },
      ref: { en: 'CET Advt. 01/2025, Appendix A, clause 4(1)', hi: 'CET विज्ञापन 01/2025, परिशिष्ट A, खंड 4(1)' },
      url: cet2025,
    },
    {
      label: { en: 'Unattempted questions', hi: 'छोड़े गए प्रश्न' },
      value: { en: 'A wrong answer costs nothing. To leave a question, fill the fifth circle on the OMR sheet; a question left without any circle filled costs 1 mark.', hi: 'गलत उत्तर पर कोई अंक नहीं कटता। कोई प्रश्न छोड़ना हो तो OMR शीट पर पाँचवाँ गोला भरें; बिना कोई गोला भरे छोड़े गए प्रश्न पर 1 अंक कटता है।' },
      ref: { en: 'CET Advt. 01/2025, Chapter 3.3', hi: 'CET विज्ञापन 01/2025, अध्याय 3.3' },
      url: cet2025,
    },
    {
      label: { en: 'Pass marks and validity', hi: 'पास अंक और वैधता' },
      value: { en: '50% for the General category and 40% for reserved categories. The CET score stays valid for 3 years from the result, and there is no limit on attempts.', hi: 'सामान्य वर्ग के लिए 50% और आरक्षित वर्गों के लिए 40%। CET स्कोर परिणाम से 3 साल तक मान्य रहता है, और प्रयासों की कोई सीमा नहीं है।' },
      ref: { en: 'CET Advt. 01/2025, Chapter 3.3; Appendix A, clauses 7(v), 7(viii), 7(ix)', hi: 'CET विज्ञापन 01/2025, अध्याय 3.3; परिशिष्ट A, खंड 7(v), 7(viii), 7(ix)' },
      url: cet2025,
    },
    {
      label: { en: 'Age and education (2025 notice)', hi: 'आयु और शिक्षा (2025 की विज्ञप्ति)' },
      value: { en: '18 to 42 years on the closing date of registration. 10+2 or equivalent, or Matric with an additional qualification.', hi: 'पंजीकरण की अंतिम तिथि को 18 से 42 वर्ष। 10+2 या समकक्ष, या अतिरिक्त योग्यता के साथ मैट्रिक।' },
      ref: { en: 'CET Advt. 01/2025, Chapters 2.1 and 4.1', hi: 'CET विज्ञापन 01/2025, अध्याय 2.1 और 4.1' },
      url: cet2025,
    },
    {
      label: { en: 'Next stage', hi: 'अगला चरण' },
      value: { en: 'CET only makes you eligible. For actual posts, HSSC holds a second exam (CET Phase-II) for CET-qualified candidates, up to 10 times the posts, picked on CET merit. Advt. 04/2026 (06.02.2026): 100 questions, 100 marks, 1 hour 45 minutes, same rule for unattempted questions.', hi: 'CET सिर्फ़ पात्र बनाता है। असली पदों के लिए HSSC, CET पास उम्मीदवारों की दूसरी परीक्षा (CET फ़ेज़-II) लेता है, पदों के 10 गुना तक, CET मेरिट से। विज्ञापन 04/2026 (06.02.2026): 100 प्रश्न, 100 अंक, 1 घंटा 45 मिनट, छोड़े गए प्रश्नों का वही नियम।' },
      ref: { en: 'HSSC Advt. 04/2026, Chapters 4 and 5', hi: 'HSSC विज्ञापन 04/2026, अध्याय 4 और 5' },
      url: phase2,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions each subject has: the notice gives only the 75% / 25% weightage, not a count per subject.',
      'The date of the next CET: the newest CET notice we could read is Advt. 01/2025.',
    ],
    hi: [
      'हर विषय में कितने प्रश्न हैं: विज्ञप्ति में सिर्फ़ 75% / 25% वेटेज दिया है, हर विषय की गिनती नहीं।',
      'अगली CET की तारीख़: जो सबसे नई CET विज्ञप्ति हम पढ़ पाए, वह विज्ञापन 01/2025 है।',
    ],
  },
  syllabus: [
    { name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, topics: { en: ['India and neighbouring countries', 'History', 'Polity and Constitution', 'Art and culture', 'Geography', 'Economy', 'National and international organisations', 'Environment', 'Current events', 'General science'], hi: ['भारत और पड़ोसी देश', 'इतिहास', 'राजव्यवस्था और संविधान', 'कला और संस्कृति', 'भूगोल', 'अर्थव्यवस्था', 'राष्ट्रीय और अंतरराष्ट्रीय संगठन', 'पर्यावरण', 'सामयिक घटनाएँ', 'सामान्य विज्ञान'] } },
    { name: { en: 'Computer Knowledge', hi: 'कंप्यूटर ज्ञान' }, topics: { en: ['Computer basics and hardware', 'Windows basics', 'MS Word, Excel and PowerPoint', 'Internet browsing and searching', 'Email'], hi: ['कंप्यूटर की मूल बातें और हार्डवेयर', 'Windows की मूल बातें', 'MS Word, Excel और PowerPoint', 'इंटरनेट ब्राउज़िंग और खोज', 'ईमेल'] } },
    { name: { en: 'Reasoning', hi: 'रीज़निंग' }, topics: { en: ['Analogies', 'Classification', 'Series', 'Coding-decoding', 'Venn diagrams', 'Figure patterns', 'Paper folding', 'Problem solving'], hi: ['सादृश्यता', 'वर्गीकरण', 'श्रृंखला', 'कोडिंग-डिकोडिंग', 'वेन आरेख', 'आकृति पैटर्न', 'कागज़ मोड़ना', 'समस्या समाधान'] } },
    { name: { en: 'Quantitative Ability', hi: 'मात्रात्मक योग्यता' }, topics: { en: ['Number system', 'Simplification', 'Fractions and decimals', 'Ratio and proportion', 'Percentage', 'Average', 'Profit and loss', 'Interest', 'Mensuration', 'Time and work', 'Time and distance', 'Tables and graphs', 'Trigonometry', 'Basic algebra', 'Geometry'], hi: ['संख्या पद्धति', 'सरलीकरण', 'भिन्न और दशमलव', 'अनुपात और समानुपात', 'प्रतिशत', 'औसत', 'लाभ और हानि', 'ब्याज', 'क्षेत्रमिति', 'समय और कार्य', 'समय और दूरी', 'तालिका और ग्राफ़', 'त्रिकोणमिति', 'प्रारंभिक बीजगणित', 'ज्यामिति'] } },
    { name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, topics: { en: ['Spot the error', 'Fill in the blanks', 'Synonyms and antonyms', 'Spelling', 'Idioms and phrases', 'One-word substitution', 'Sentence improvement', 'Active and passive voice', 'Direct and indirect speech', 'Comprehension'], hi: ['त्रुटि पहचानना', 'रिक्त स्थान भरना', 'समानार्थी और विलोम', 'वर्तनी', 'मुहावरे और वाक्यांश', 'एक शब्द', 'वाक्य सुधार', 'कर्तृवाच्य और कर्मवाच्य', 'प्रत्यक्ष और अप्रत्यक्ष कथन', 'गद्यांश'] } },
    { name: { en: 'Hindi Language', hi: 'हिंदी भाषा' }, topics: { en: ['Hindi grammar and vocabulary', 'Kinds of words and parts of speech', 'Synonyms', 'Antonyms', 'Idioms'], hi: ['हिंदी व्याकरण और शब्दावली', 'शब्द-भेद', 'पर्यायवाची', 'विलोम', 'मुहावरे'] } },
    { name: { en: 'General Knowledge of Haryana', hi: 'हरियाणा का सामान्य ज्ञान' }, topics: { en: ['History', 'Literature', 'Geography', 'Economy', 'Civics and polity', 'Environment', 'Art, culture and customs', 'Current affairs of Haryana'], hi: ['इतिहास', 'साहित्य', 'भूगोल', 'अर्थव्यवस्था', 'नागरिक शास्त्र और राजव्यवस्था', 'पर्यावरण', 'कला, संस्कृति और रीति-रिवाज', 'हरियाणा की सामयिक घटनाएँ'] } },
  ],
  syllabusSource: { name: 'HSSC, CET Advt. No. 01/2025, Appendix C (topics shortened)', url: cet2025 },
  intro: {
    en: [
      'Haryana CET is the common first test for Group C jobs in the Haryana government. The Haryana Staff Selection Commission (HSSC) holds it. Passing it does not give a job by itself: it makes you eligible, and the CET score is then used to shortlist candidates for each recruitment.',
      'In the 2025 notice the paper had 100 questions for 100 marks in 1 hour 45 minutes. A wrong answer costs nothing, but a question left without filling the fifth circle costs 1 mark. A quarter of the weight is on General Knowledge of Haryana.',
    ],
    hi: [
      'हरियाणा CET, हरियाणा सरकार की ग्रुप C नौकरियों की साझा पहली परीक्षा है। इसे हरियाणा कर्मचारी चयन आयोग (HSSC) कराता है। इसे पास करने से सीधे नौकरी नहीं मिलती: इससे आप पात्र बनते हैं, और फिर हर भर्ती में CET स्कोर से उम्मीदवार छाँटे जाते हैं।',
      '2025 की विज्ञप्ति में प्रश्नपत्र में 1 घंटा 45 मिनट में 100 अंकों के 100 प्रश्न थे। गलत उत्तर पर कुछ नहीं कटता, पर पाँचवाँ गोला भरे बिना छोड़े गए प्रश्न पर 1 अंक कटता है। एक-चौथाई वेटेज हरियाणा के सामान्य ज्ञान का है।',
    ],
  },
  prepTips: {
    en: [
      'Never leave a question blank: either answer it or fill the fifth circle, because a blank question costs 1 mark.',
      'Give Haryana GK steady time every week, since it carries 25% of the weight; start with the Haryana GK set.',
      'Hindi and English are at Matric level: daily grammar and vocabulary practice is enough to score well.',
      'Learn computer basics (Windows, MS Office, internet and email); they are in the syllabus.',
    ],
    hi: [
      'कोई प्रश्न खाली न छोड़ें: या तो उत्तर दें या पाँचवाँ गोला भरें, क्योंकि खाली प्रश्न पर 1 अंक कटता है।',
      'हरियाणा GK को हर हफ़्ते नियमित समय दें, क्योंकि उसका वेटेज 25% है; शुरुआत हरियाणा GK सेट से करें।',
      'हिंदी और अंग्रेज़ी मैट्रिक स्तर की हैं: रोज़ व्याकरण और शब्दावली का अभ्यास अच्छे अंकों के लिए काफ़ी है।',
      'कंप्यूटर की मूल बातें (Windows, MS Office, इंटरनेट और ईमेल) सीखें; ये पाठ्यक्रम में हैं।',
    ],
  },
};
