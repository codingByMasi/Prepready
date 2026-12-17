// Exam pack: SSC Stenographer Grade C and D computer based exam, with the stenography skill test described in facts.
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-steno/ssc-details/syllabus-of-exam/';
// The 2026 notice, as published by National Test House (Government of India), because ssc.gov.in could not be reached.
const notice = 'https://nth.gov.in/storage/recruitment-notices/30bbc4c51c3693d4fea74205ea9a7982b7b3e74e_34.pdf';

export default {
  id: 'ssc-stenographer',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC Stenographer C and D', hi: 'SSC स्टेनोग्राफ़र C और D' },
  fullName: { en: "SSC Stenographer Grade 'C' and 'D' Examination, computer based exam", hi: "SSC स्टेनोग्राफ़र ग्रेड 'C' और 'D' परीक्षा, कंप्यूटर आधारित परीक्षा" },
  minutes: 120,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  // The English part has 100 questions, more than our English practice pool, and the skill test cannot be practised here, so there is no mock yet.
  mock: false,
  sections: [
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 50 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 50 },
    { subject: 'english', name: { en: 'English Language and Comprehension', hi: 'अंग्रेज़ी भाषा और बोध' }, questions: 100 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: "SSC, Stenographer Grade 'C' and 'D' Examination, 2026 notice, para 13 (copy on the National Test House site)", url: notice },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Computer based exam (2026 notice)', hi: 'कंप्यूटर आधारित परीक्षा (2026 की अधिसूचना)' },
      value: { en: '200 questions, 200 marks, 2 hours, with a sectional timer: 30 minutes for Reasoning, 30 minutes for General Awareness and 60 minutes for English (scribe candidates: 40, 40 and 80 minutes). 0.25 mark is cut for each wrong answer.', hi: '200 प्रश्न, 200 अंक, 2 घंटे, हर भाग का अलग समय: रीज़निंग 30 मिनट, सामान्य जागरूकता 30 मिनट और अंग्रेज़ी 60 मिनट (स्क्राइब वाले उम्मीदवार: 40, 40 और 80 मिनट)। हर गलत उत्तर पर 0.25 अंक कटता है।' },
      ref: { en: '2026 notice, para 13.1 and 13.3', hi: '2026 की अधिसूचना, पैरा 13.1 और 13.3' },
      url: notice,
    },
    {
      label: { en: 'Skill test in stenography', hi: 'स्टेनोग्राफ़ी कौशल परीक्षा' },
      value: { en: 'For shortlisted candidates: one 10-minute dictation in English or Hindi, at 100 words a minute for Grade C and 80 words a minute for Grade D. Transcription time: Grade C 40 minutes in English, 55 in Hindi; Grade D 50 minutes in English, 65 in Hindi (scribe candidates: Grade C 55 and 75, Grade D 70 and 90).', hi: 'चुने गए उम्मीदवारों के लिए: अंग्रेज़ी या हिंदी में 10 मिनट का एक डिक्टेशन, ग्रेड C के लिए 100 शब्द प्रति मिनट और ग्रेड D के लिए 80 शब्द प्रति मिनट। ट्रांसक्रिप्शन का समय: ग्रेड C अंग्रेज़ी 40 मिनट, हिंदी 55 मिनट; ग्रेड D अंग्रेज़ी 50 मिनट, हिंदी 65 मिनट (स्क्राइब वाले उम्मीदवार: ग्रेड C 55 और 75, ग्रेड D 70 और 90)।' },
      ref: { en: '2026 notice, para 15.1', hi: '2026 की अधिसूचना, पैरा 15.1' },
      url: notice,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की अधिसूचना)' },
      value: { en: 'On 01.08.2026. Grade C: 18 to 30 years (born 02.08.1996 to 01.08.2008). Grade D: 18 to 27 years (born 02.08.1999 to 01.08.2008).', hi: '01.08.2026 को। ग्रेड C: 18 से 30 वर्ष (जन्म 02.08.1996 से 01.08.2008)। ग्रेड D: 18 से 27 वर्ष (जन्म 02.08.1999 से 01.08.2008)।' },
      ref: { en: '2026 notice, para 5.1', hi: '2026 की अधिसूचना, पैरा 5.1' },
      url: notice,
    },
    {
      label: { en: 'Education (2026 notice)', hi: 'शिक्षा (2026 की अधिसूचना)' },
      value: { en: '12th standard or equivalent passed from a recognized board or university on or before 01.08.2026.', hi: 'किसी मान्यता प्राप्त बोर्ड या विश्वविद्यालय से 12वीं या समकक्ष पास, 01.08.2026 तक।' },
      ref: { en: '2026 notice, para 8.1', hi: '2026 की अधिसूचना, पैरा 8.1' },
      url: notice,
    },
    {
      label: { en: 'Vacancies (2026 notice)', hi: 'रिक्तियाँ (2026 की अधिसूचना)' },
      value: { en: 'About 731, a tentative number. The Commission said post-wise numbers would be published later.', hi: 'लगभग 731, यह अस्थायी संख्या है। आयोग ने कहा कि पदवार संख्या बाद में जारी होगी।' },
      ref: { en: '2026 notice, para 2', hi: '2026 की अधिसूचना, पैरा 2' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'Pay level of Grade C and Grade D: the parts of the 2026 notice we could read do not state it.',
    ],
    hi: [
      'ग्रेड C और ग्रेड D का वेतन स्तर: 2026 की अधिसूचना के जो हिस्से हम पढ़ पाए, उनमें यह नहीं लिखा।',
    ],
  },
  syllabus: [
    {
      name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' },
      topics: {
        en: ['Verbal and non-verbal questions', 'Analogies, similarities and differences', 'Space visualization', 'Problem solving, analysis, judgment, decision making', 'Visual memory, discriminating observation', 'Relationship concepts', 'Arithmetical reasoning and arithmetical number series', 'Verbal and figure classification', 'Non-verbal series', 'Abstract ideas and symbols, arithmetical computation'],
        hi: ['शाब्दिक और अशाब्दिक प्रश्न', 'सादृश्य, समानताएँ और अंतर', 'स्थान कल्पना', 'समस्या समाधान, विश्लेषण, निर्णय क्षमता, निर्णय लेना', 'दृश्य स्मृति, बारीक अवलोकन', 'संबंध अवधारणाएँ', 'अंकगणितीय तर्क और अंकगणितीय संख्या श्रृंखला', 'शाब्दिक और आकृति वर्गीकरण', 'अशाब्दिक श्रृंखला', 'अमूर्त विचार और प्रतीक, अंकगणितीय गणना'],
      },
    },
    {
      name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' },
      topics: {
        en: ['Awareness of the environment around you and its application to society', 'Current events and everyday science', 'India and its neighbouring countries: sports, history, culture, geography, economic scene, general polity including the Indian Constitution, scientific research'],
        hi: ['आसपास के वातावरण की जानकारी और समाज में उसका उपयोग', 'समसामयिक घटनाएँ और रोज़मर्रा का विज्ञान', 'भारत और उसके पड़ोसी देश: खेल, इतिहास, संस्कृति, भूगोल, आर्थिक परिदृश्य, भारतीय संविधान सहित सामान्य राजव्यवस्था, वैज्ञानिक अनुसंधान'],
      },
    },
    {
      name: { en: 'English Language and Comprehension', hi: 'अंग्रेज़ी भाषा और बोध' },
      topics: {
        en: ['Vocabulary and grammar', 'Sentence structure', 'Synonyms, antonyms and correct usage', 'Writing ability'],
        hi: ['शब्दावली और व्याकरण', 'वाक्य रचना', 'समानार्थी, विलोम और सही प्रयोग', 'लेखन क्षमता'],
      },
    },
  ],
  syllabusSource: { name: "SATHEE (IIT Kanpur), SSC Stenographer syllabus, from the Stenographer Grade 'C' and 'D' 2025 notice", url: syllabusUrl },
  intro: {
    en: [
      'SSC Stenographer Grade C and D is the Staff Selection Commission exam for stenographers. The computer based exam has 200 questions (50 reasoning, 50 general awareness and 100 English), 1 mark each, in 2 hours, with a separate timer for each part (30, 30 and 60 minutes in the 2026 notice). A wrong answer costs 0.25 marks.',
      'Shortlisted candidates then take a stenography skill test: a 10-minute dictation at 100 words a minute for Grade C or 80 words a minute for Grade D, then a transcription of it.',
    ],
    hi: [
      'SSC स्टेनोग्राफ़र ग्रेड C और D कर्मचारी चयन आयोग की स्टेनोग्राफ़र भर्ती परीक्षा है। कंप्यूटर आधारित परीक्षा में 200 प्रश्न होते हैं (50 रीज़निंग, 50 सामान्य जागरूकता और 100 अंग्रेज़ी), हर प्रश्न 1 अंक का, 2 घंटे में, और हर भाग का अलग टाइमर है (2026 की अधिसूचना में 30, 30 और 60 मिनट)। हर गलत उत्तर पर 0.25 अंक कटता है।',
      'चुने गए उम्मीदवार फिर स्टेनोग्राफ़ी कौशल परीक्षा देते हैं: ग्रेड C के लिए 100 शब्द प्रति मिनट या ग्रेड D के लिए 80 शब्द प्रति मिनट पर 10 मिनट का डिक्टेशन, फिर उसका ट्रांसक्रिप्शन।',
    ],
  },
  prepTips: {
    en: [
      'English is half of the paper (100 of 200 questions): practise grammar, vocabulary and reading every day.',
      'Shorthand speed takes months to build, so practise dictation daily alongside the written exam.',
      'Each part has its own timer, so practise reasoning and general awareness sets at 36 seconds a question (50 questions in 30 minutes).',
    ],
    hi: [
      'अंग्रेज़ी आधा पेपर है (200 में से 100 प्रश्न): रोज़ व्याकरण, शब्दावली और पढ़ने का अभ्यास करें।',
      'शॉर्टहैंड की रफ़्तार बनने में महीनों लगते हैं, इसलिए लिखित परीक्षा के साथ रोज़ डिक्टेशन का अभ्यास करें।',
      'हर भाग का अपना टाइमर है, इसलिए रीज़निंग और सामान्य जागरूकता के सेट 36 सेकंड प्रति प्रश्न की रफ़्तार से करें (30 मिनट में 50 प्रश्न)।',
    ],
  },
};
