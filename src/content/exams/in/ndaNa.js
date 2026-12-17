// Exam pack: UPSC National Defence Academy and Naval Academy (NDA & NA) written exam, from the NDA & NA (I) 2027 notice.
const notice = 'https://www.upsc.gov.in/uploads/2026/09/Notif-NDANA-I-27-Engl-02122027.pdf';
const papers = 'https://www.upsc.gov.in/exam-documents/question-papers/';

export default {
  id: 'nda-na',
  country: 'in',
  group: 'upsc',
  name: { en: 'NDA & NA', hi: 'NDA & NA' },
  fullName: { en: 'UPSC National Defence Academy and Naval Academy Examination, written papers', hi: 'UPSC राष्ट्रीय रक्षा अकादमी तथा नौसेना अकादमी परीक्षा, लिखित प्रश्नपत्र' },
  // Question counts come from UPSC's 2026 question booklets, but the marks per question and the Part A / Part B split are not stated anywhere we read, and Paper I is class 12 maths, so there is no mock test.
  patternConfirmed: false,
  minutes: 150,
  marksPerQuestion: null,
  totalMarks: 900,
  negative: { value: null, label: { en: 'one third of the question\'s marks for a wrong answer', hi: 'गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई' } },
  sections: [
    { subject: 'maths', name: { en: 'Paper I: Mathematics (300 marks, 2½ hours)', hi: 'प्रश्नपत्र I: गणित (300 अंक, 2½ घंटे)' }, questions: 120 },
    { subject: 'awareness', bank: ['english', 'awareness', 'science'], name: { en: 'Paper II: General Ability Test, Part A English (200 marks) and Part B General Knowledge (400 marks), 2½ hours', hi: 'प्रश्नपत्र II: सामान्य योग्यता परीक्षा, भाग A अंग्रेज़ी (200 अंक) और भाग B सामान्य ज्ञान (400 अंक), 2½ घंटे' }, questions: 150 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'UPSC, NDA & NA Examination (I) 2027 notice (Notice No. 03/2027), Appendix I and II', url: notice },
  official: { name: { en: 'Union Public Service Commission, upsc.gov.in', hi: 'संघ लोक सेवा आयोग, upsc.gov.in' }, url: 'https://upsc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Questions per paper (2026 booklets)', hi: 'हर प्रश्नपत्र में प्रश्न (2026 की प्रश्न पुस्तिकाएँ)' },
      value: { en: 'The NDA & NA (II) 2026 question booklets on the UPSC website say Mathematics has 120 items and the General Ability Test has 150 items (Parts A and B together, all of equal marks).', hi: 'UPSC की वेबसाइट पर NDA & NA (II) 2026 की प्रश्न पुस्तिकाओं के अनुसार गणित में 120 प्रश्न हैं और सामान्य योग्यता परीक्षा में 150 प्रश्न (भाग A और B मिलाकर, सबके अंक बराबर)।' },
      ref: { en: 'UPSC question papers page, NDA & NA (II) 2026 booklets, cover pages (uploaded 14.09.2026)', hi: 'UPSC प्रश्न पत्र पेज, NDA & NA (II) 2026 की पुस्तिकाएँ, पहले पेज (14.09.2026 को अपलोड)' },
      url: papers,
    },
    {
      label: { en: 'Written exam (2027 notice)', hi: 'लिखित परीक्षा (2027 की सूचना)' },
      value: { en: 'Two objective papers: Mathematics (300 marks) and General Ability Test (600 marks), 2½ hours each, 900 marks in all. Then an SSB test and interview of 900 marks.', hi: 'दो वस्तुनिष्ठ प्रश्नपत्र: गणित (300 अंक) और सामान्य योग्यता परीक्षा (600 अंक), हर एक 2½ घंटे का, कुल 900 अंक। इसके बाद 900 अंकों का SSB टेस्ट और इंटरव्यू।' },
      ref: { en: '2027 notice, Appendix I, Part A', hi: '2027 की सूचना, परिशिष्ट I, भाग A' },
      url: notice,
    },
    {
      label: { en: 'Negative marking', hi: 'नेगेटिव मार्किंग' },
      value: { en: 'One third of the marks of a question is cut for each wrong answer. Marking more than one answer counts as wrong. A blank question loses nothing.', hi: 'हर गलत उत्तर पर उस प्रश्न के अंकों का एक-तिहाई कटता है। एक से ज़्यादा उत्तर देना गलत माना जाता है। खाली छोड़े प्रश्न पर कोई अंक नहीं कटता।' },
      ref: { en: '2027 notice, Appendix II, para 3', hi: '2027 की सूचना, परिशिष्ट II, पैरा 3' },
      url: notice,
    },
    {
      label: { en: 'Age (NDA & NA I 2027)', hi: 'आयु (NDA & NA I 2027)' },
      value: { en: 'Unmarried candidates born not earlier than 01 July 2008 and not later than 01 July 2011.', hi: 'अविवाहित उम्मीदवार जिनका जन्म 01 जुलाई 2008 से पहले और 01 जुलाई 2011 के बाद न हुआ हो।' },
      ref: { en: '2027 notice, section 3(b)', hi: '2027 की सूचना, खंड 3(b)' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'Army wing: 12th class pass (10+2 pattern) or equivalent. Air Force and Naval wings, and the 10+2 Cadet Entry at the Indian Naval Academy: 12th class pass with Physics, Chemistry and Mathematics.', hi: 'थल सेना विंग: 12वीं पास (10+2 पद्धति) या समकक्ष। वायु सेना और नौसेना विंग, और भारतीय नौसेना अकादमी की 10+2 कैडेट एंट्री: भौतिकी, रसायन और गणित के साथ 12वीं पास।' },
      ref: { en: '2027 notice, section 3(c)', hi: '2027 की सूचना, खंड 3(c)' },
      url: notice,
    },
    {
      label: { en: 'Vacancies (NDA & NA I 2027)', hi: 'रिक्तियाँ (NDA & NA I 2027)' },
      value: { en: '394 in all: Army 208, Navy 42, Air Force 120 (Flying 92, Ground Duties Tech 18, Non-Tech 10) and Naval Academy 10+2 Cadet Entry 24.', hi: 'कुल 394: थल सेना 208, नौसेना 42, वायु सेना 120 (फ़्लाइंग 92, ग्राउंड ड्यूटी टेक 18, नॉन-टेक 10) और नौसेना अकादमी 10+2 कैडेट एंट्री 24।' },
      ref: { en: '2027 notice, section 1', hi: '2027 की सूचना, खंड 1' },
      url: notice,
    },
    {
      label: { en: 'Dates (NDA & NA I 2027)', hi: 'तारीख़ें (NDA & NA I 2027)' },
      value: { en: 'Notice 02.12.2026, apply by 22.12.2026 (6 PM), exam on 11.04.2027.', hi: 'सूचना 02.12.2026, आवेदन 22.12.2026 (शाम 6 बजे) तक, परीक्षा 11.04.2027 को।' },
      ref: { en: '2027 notice, cover page and section 6', hi: '2027 की सूचना, पहला पेज और खंड 6' },
      url: notice,
    },
  ],
  syllabus: [
    {
      name: { en: 'Paper I: Mathematics', hi: 'प्रश्नपत्र I: गणित' },
      topics: {
        en: ['Algebra', 'Matrices and Determinants', 'Trigonometry', 'Analytical Geometry of two and three dimensions', 'Differential Calculus', 'Integral Calculus and Differential Equations', 'Vector Algebra', 'Statistics and Probability'],
        hi: ['बीजगणित', 'आव्यूह और सारणिक', 'त्रिकोणमिति', 'दो और तीन विमाओं की विश्लेषणात्मक ज्यामिति', 'अवकल गणित', 'समाकलन गणित और अवकल समीकरण', 'सदिश बीजगणित', 'सांख्यिकी और प्रायिकता'],
      },
    },
    {
      name: { en: 'Paper II, Part A: English', hi: 'प्रश्नपत्र II, भाग A: अंग्रेज़ी' },
      topics: { en: ['Grammar and usage', 'Vocabulary', 'Comprehension and cohesion'], hi: ['व्याकरण और प्रयोग', 'शब्दावली', 'बोध और सुसंगति (कोहेज़न)'] },
    },
    {
      name: { en: 'Paper II, Part B: General Knowledge (about how much of the 400 marks)', hi: 'प्रश्नपत्र II, भाग B: सामान्य ज्ञान (400 अंकों में लगभग कितना हिस्सा)' },
      topics: {
        en: ['Physics: about 25%', 'Chemistry: about 15%', 'General Science: about 10%', 'History and Freedom Movement: about 20%', 'Geography: about 20%', 'Current Events: about 10%'],
        hi: ['भौतिकी: लगभग 25%', 'रसायन: लगभग 15%', 'सामान्य विज्ञान: लगभग 10%', 'इतिहास और स्वतंत्रता आंदोलन: लगभग 20%', 'भूगोल: लगभग 20%', 'समसामयिक घटनाएँ: लगभग 10%'],
      },
    },
  ],
  syllabusSource: { name: 'UPSC, NDA & NA (I) 2027 notice, Appendix I, Part B', url: notice },
  notConfirmed: {
    en: [
      'The marks for each question, and how the 150 General Ability Test questions are split between English (Part A) and General Knowledge (Part B): the notice gives marks per paper and part, and the booklets give only the total number of questions.',
      'Height and other physical standards: the notice refers to the medical standards on the Indian Army website, which we could not read.',
    ],
    hi: [
      'हर प्रश्न के अंक, और सामान्य योग्यता परीक्षा के 150 प्रश्न अंग्रेज़ी (भाग A) और सामान्य ज्ञान (भाग B) में कैसे बँटते हैं: सूचना में हर प्रश्नपत्र और भाग के अंक दिए हैं, और पुस्तिकाओं में केवल कुल प्रश्न।',
      'लंबाई और दूसरे शारीरिक मानक: सूचना भारतीय सेना की वेबसाइट पर दिए चिकित्सा मानकों की ओर भेजती है, जिन्हें हम पढ़ नहीं पाए।',
    ],
  },
  intro: {
    en: [
      'The NDA & NA exam, held by UPSC, selects young candidates for the Army, Navy and Air Force wings of the National Defence Academy and for the 10+2 Cadet Entry at the Indian Naval Academy. The NDA & NA (I) 2027 notice lists 394 vacancies, with the exam on 11 April 2027.',
      'There are two objective papers of 2½ hours each: Mathematics (120 questions, 300 marks) and the General Ability Test (English and General Knowledge, 150 questions, 600 marks). A wrong answer costs one third of the question\'s marks. Those who qualify go on to the SSB test and interview of 900 marks.',
    ],
    hi: [
      'NDA & NA परीक्षा UPSC कराता है। इससे राष्ट्रीय रक्षा अकादमी की थल सेना, नौसेना और वायु सेना विंग और भारतीय नौसेना अकादमी की 10+2 कैडेट एंट्री के लिए युवा उम्मीदवार चुने जाते हैं। NDA & NA (I) 2027 की सूचना में 394 रिक्तियाँ हैं और परीक्षा 11 अप्रैल 2027 को है।',
      '2½-2½ घंटे के दो वस्तुनिष्ठ प्रश्नपत्र होते हैं: गणित (120 प्रश्न, 300 अंक) और सामान्य योग्यता परीक्षा (अंग्रेज़ी और सामान्य ज्ञान, 150 प्रश्न, 600 अंक)। गलत उत्तर पर प्रश्न के अंकों का एक-तिहाई कटता है। पास होने वाले 900 अंकों के SSB टेस्ट और इंटरव्यू तक जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Paper I includes calculus, matrices, vectors and probability, which go beyond class 10: study these from your class 11 and 12 books, because the maths sets on this site are class 10 level.',
      'General Knowledge carries 400 marks, and physics, chemistry and general science make up about half of it: revise school science along with history, geography and current events.',
      'Use the English, general awareness and science sets here for Paper II practice.',
      'Because a wrong answer costs one third of the marks, answer only when you can rule out most options.',
    ],
    hi: [
      'प्रश्नपत्र I में कलन, आव्यूह, सदिश और प्रायिकता भी हैं, जो कक्षा 10 से आगे हैं: इन्हें कक्षा 11 और 12 की किताबों से पढ़ें, क्योंकि इस साइट के गणित सेट कक्षा 10 के स्तर के हैं।',
      'सामान्य ज्ञान 400 अंकों का है और उसका लगभग आधा हिस्सा भौतिकी, रसायन और सामान्य विज्ञान है: इतिहास, भूगोल और समसामयिक घटनाओं के साथ स्कूल का विज्ञान भी दोहराएँ।',
      'प्रश्नपत्र II के अभ्यास के लिए यहाँ के अंग्रेज़ी, सामान्य जागरूकता और विज्ञान सेट करें।',
      'गलत उत्तर पर एक-तिहाई अंक कटते हैं, इसलिए तभी उत्तर दें जब ज़्यादातर विकल्प हटा सकें।',
    ],
  },
};
