// Exam pack: MAHA TET 2026 (Maharashtra Teacher Eligibility Test), Paper I shown as sections, Paper II in facts; guide only.
const framework = 'https://www.mahatet.in/Images/ImportantDocuments/Sep%2019,%202024%205-59%20PM.pdf';
const advert = 'https://www.mahatet.in/Notices/Advertisement/ShowAdvertisement';
const faq = 'https://www.mahatet.in/Main/DownloadMedia?folderName=ImportantDocuments&fileName=FAQ%202026.pdf';
const postponed = 'https://www.mahatet.in/Main/DownloadMedia?folderName=ImportantDocuments&fileName=CANCEL_PRAKATAN_TET%201_260627_130603.pdf';

export default {
  id: 'maha-tet',
  country: 'in',
  group: 'state',
  state: 'maharashtra',
  name: { en: 'MAHA TET', hi: 'MAHA TET' },
  fullName: {
    en: 'Maharashtra Teacher Eligibility Test (MAHA TET) 2026 by the Maharashtra State Council of Examination, Pune, Paper I (Std 1 to 5) and Paper II (Std 6 to 8)',
    hi: 'महाराष्ट्र शिक्षक पात्रता परीक्षा (MAHA TET) 2026, महाराष्ट्र राज्य परीक्षा परिषद, पुणे द्वारा, पेपर I (कक्षा 1 से 5) और पेपर II (कक्षा 6 से 8)',
  },
  // Section counts, marks and time are confirmed, but no notice we read states negative marking, and Child Development and
  // Pedagogy and Environmental Studies have no practice bank, so there is no mock test.
  patternConfirmed: false,
  mock: false,
  minutes: 150,
  marksPerQuestion: 1,
  totalMarks: 150,
  negative: { value: null, label: { en: 'not stated in the notices we read', hi: 'हमारे पढ़े गए सूचना पत्रों में उल्लेख नहीं' } },
  // Paper I (Std 1 to 5) is shown here. Paper II is described in the facts.
  sections: [
    { subject: 'language', name: { en: 'Paper I: Language I', hi: 'पेपर I: भाषा 1' }, questions: 30 },
    { subject: 'language', name: { en: 'Paper I: Language II', hi: 'पेपर I: भाषा 2' }, questions: 30 },
    { subject: 'pedagogy', name: { en: 'Paper I: Child Development and Pedagogy', hi: 'पेपर I: बाल मनोविज्ञान और अध्यापन शास्त्र' }, questions: 30 },
    { subject: 'maths', name: { en: 'Paper I: Mathematics', hi: 'पेपर I: गणित' }, questions: 30 },
    { subject: 'evs', name: { en: 'Paper I: Environmental Studies', hi: 'पेपर I: पर्यावरण अध्ययन' }, questions: 30 },
  ],
  // Maths, English and Hindi sets from SSC GD help with the Mathematics and language parts.
  setsFrom: ['ssc-gd'],
  source: { name: 'Maharashtra State Council of Examination, Pune, MAHA TET paper and section framework (PDF of 19-09-2024), pages 1 and 2', url: framework },
  official: { name: { en: 'Maharashtra State Council of Examination, Pune, mahatet.in', hi: 'महाराष्ट्र राज्य परीक्षा परिषद, पुणे, mahatet.in' }, url: 'https://www.mahatet.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Exam postponed (2026)', hi: 'परीक्षा स्थगित (2026)' },
      value: {
        en: 'A council notice dated 27-06-2026 postponed the MAHA TET 2026 exam. It gave no new date. Check mahatet.in for the new date.',
        hi: 'परिषद की 27-06-2026 की सूचना से MAHA TET 2026 की परीक्षा स्थगित की गई। उसमें नई तारीख़ नहीं दी गई। नई तारीख़ के लिए mahatet.in देखें।',
      },
      ref: { en: 'Postponement notice of 27-06-2026', hi: '27-06-2026 की स्थगन सूचना' },
      url: postponed,
    },
    {
      label: { en: 'Which paper', hi: 'कौन-सा पेपर' },
      value: {
        en: 'Paper I is for teaching Std 1 to 5. Paper II is for Std 6 to 8. Each paper has 150 questions for 150 marks.',
        hi: 'पेपर I कक्षा 1 से 5 पढ़ाने के लिए है। पेपर II कक्षा 6 से 8 के लिए है। हर पेपर में 150 अंकों के 150 प्रश्न होते हैं।',
      },
      ref: { en: 'Framework PDF, pages 1 and 2', hi: 'ढाँचा PDF, पेज 1 और 2' },
      url: framework,
    },
    {
      label: { en: 'Paper II (Std 6 to 8)', hi: 'पेपर II (कक्षा 6 से 8)' },
      value: {
        en: 'Language I 30, Language II 30, Child Development and Pedagogy 30, and either Mathematics and Science 60 or Social Studies 60. 150 questions, 150 marks.',
        hi: 'भाषा 1: 30, भाषा 2: 30, बाल मनोविज्ञान और अध्यापन शास्त्र 30, और गणित व विज्ञान 60 या सामाजिक अध्ययन 60। 150 प्रश्न, 150 अंक।',
      },
      ref: { en: 'Framework PDF, page 2', hi: 'ढाँचा PDF, पेज 2' },
      url: framework,
    },
    {
      label: { en: 'Time (2026 advertisement)', hi: 'समय (2026 का विज्ञापन)' },
      value: {
        en: 'Paper I from 10:30 AM to 1:00 PM and Paper II from 2:30 PM to 5:00 PM, so 2 hours 30 minutes each.',
        hi: 'पेपर I सुबह 10:30 से दोपहर 1:00 बजे तक और पेपर II दोपहर 2:30 से शाम 5:00 बजे तक, यानी हर पेपर 2 घंटे 30 मिनट।',
      },
      ref: { en: 'Advertisement of 25-03-2026', hi: '25-03-2026 का विज्ञापन' },
      url: advert,
    },
    {
      label: { en: 'Mediums', hi: 'माध्यम' },
      value: {
        en: 'Each paper is offered in Marathi, English, Urdu, Hindi, Bengali, Kannada, Telugu, Gujarati and Sindhi.',
        hi: 'हर पेपर मराठी, अंग्रेज़ी, उर्दू, हिंदी, बांग्ला, कन्नड़, तेलुगु, गुजराती और सिंधी माध्यम में होता है।',
      },
      ref: { en: 'Framework PDF, medium codes', hi: 'ढाँचा PDF, माध्यम कोड' },
      url: framework,
    },
    {
      label: { en: 'Applications (2026)', hi: 'आवेदन (2026)' },
      value: {
        en: 'Online applications for MAHA TET 2026 were open from 27-03-2026 to 16-04-2026.',
        hi: 'MAHA TET 2026 के ऑनलाइन आवेदन 27-03-2026 से 16-04-2026 तक खुले थे।',
      },
      ref: { en: 'Advertisement of 25-03-2026', hi: '25-03-2026 का विज्ञापन' },
      url: advert,
    },
    {
      label: { en: 'Fee (2026 FAQ)', hi: 'शुल्क (2026 FAQ)' },
      value: {
        en: 'Paper I or Paper II: Rs 1000 (Rs 700 for SC, ST and disabled candidates). Both papers: Rs 1200 (Rs 900).',
        hi: 'पेपर I या पेपर II: ₹1000 (अनुसूचित जाति, जनजाति और दिव्यांग उम्मीदवारों के लिए ₹700)। दोनों पेपर: ₹1200 (₹900)।',
      },
      ref: { en: 'FAQ 2026, question 17', hi: 'FAQ 2026, प्रश्न 17' },
      url: faq,
    },
  ],
  notConfirmed: {
    en: [
      'Whether a wrong answer loses marks: none of the notices we read says so.',
      'The pass mark and how long the certificate is valid.',
      'The new exam date after the postponement of 27-06-2026.',
      'Full eligibility: the eligibility table in the 2026 FAQ did not come through clearly, so read it on mahatet.in.',
    ],
    hi: [
      'गलत उत्तर पर अंक कटते हैं या नहीं: हमारे पढ़े गए किसी सूचना पत्र में इसका उल्लेख नहीं है।',
      'पास होने के अंक और प्रमाणपत्र कितने समय तक मान्य है।',
      '27-06-2026 के स्थगन के बाद परीक्षा की नई तारीख़।',
      'पूरी पात्रता: 2026 FAQ की पात्रता तालिका साफ़ नहीं पढ़ी जा सकी, इसलिए उसे mahatet.in पर पढ़ें।',
    ],
  },
  intro: {
    en: [
      'MAHA TET is the Maharashtra Teacher Eligibility Test, run by the Maharashtra State Council of Examination, Pune. Paper I is for teachers of Std 1 to 5 and Paper II for Std 6 to 8.',
      'Each paper has 150 one-mark questions in 2 hours 30 minutes. Paper I has five parts of 30 questions: two languages, child development and pedagogy, mathematics and environmental studies. The 2026 exam was postponed by a notice of 27-06-2026, and no new date had been given.',
    ],
    hi: [
      'MAHA TET महाराष्ट्र शिक्षक पात्रता परीक्षा है, जिसे महाराष्ट्र राज्य परीक्षा परिषद, पुणे कराती है। पेपर I कक्षा 1 से 5 के शिक्षकों के लिए और पेपर II कक्षा 6 से 8 के लिए है।',
      'हर पेपर में 2 घंटे 30 मिनट में 1-1 अंक के 150 प्रश्न होते हैं। पेपर I में 30-30 प्रश्नों के पाँच भाग हैं: दो भाषाएँ, बाल मनोविज्ञान और अध्यापन शास्त्र, गणित और पर्यावरण अध्ययन। 2026 की परीक्षा 27-06-2026 की सूचना से स्थगित की गई, और नई तारीख़ नहीं दी गई थी।',
    ],
  },
  prepTips: {
    en: [
      'Child Development and Pedagogy is 30 questions in both papers: study how children learn and how to teach.',
      'Choose your two languages and your medium early, and practise reading passages in them.',
      'In Paper II, Mathematics and Science or Social Studies is 60 of the 150 questions, so give it the most time.',
      'Keep checking mahatet.in for the new exam date and admit card.',
    ],
    hi: [
      'बाल मनोविज्ञान और अध्यापन शास्त्र दोनों पेपर में 30 प्रश्नों का है: बच्चे कैसे सीखते हैं और कैसे पढ़ाया जाए, यह पढ़ें।',
      'अपनी दोनों भाषाएँ और माध्यम जल्दी तय करें, और उनमें गद्यांश पढ़ने का अभ्यास करें।',
      'पेपर II में गणित व विज्ञान या सामाजिक अध्ययन 150 में से 60 प्रश्नों का है, इसलिए उसे सबसे ज़्यादा समय दें।',
      'नई परीक्षा तारीख़ और प्रवेश पत्र के लिए mahatet.in देखते रहें।',
    ],
  },
};
