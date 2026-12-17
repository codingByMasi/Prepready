// Exam pack: SSC Stenographer Grade C and D computer based exam, with the stenography skill test described in facts.
const pattern = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-steno/ssc-details/exam-pattern/';
const syllabusUrl = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-steno/ssc-details/syllabus-of-exam/';
const eligibility = 'https://satheessc.iitk.ac.in/sathee-ssc/ssc-exams/ssc-steno/ssc-details/eligibility-criteria/';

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
  source: { name: "SATHEE (IIT Kanpur), SSC Stenographer exam pattern, from the Stenographer Grade 'C' and 'D' 2025 notice", url: pattern },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Computer based exam (2025 notice)', hi: 'कंप्यूटर आधारित परीक्षा (2025 की अधिसूचना)' },
      value: { en: '200 questions, 200 marks, 2 hours (2 hours 40 minutes for candidates eligible for a scribe), in English and Hindi. 0.25 mark is cut for each wrong answer.', hi: '200 प्रश्न, 200 अंक, 2 घंटे (स्क्राइब के पात्र उम्मीदवारों के लिए 2 घंटे 40 मिनट), अंग्रेज़ी और हिंदी में। हर गलत उत्तर पर 0.25 अंक कटता है।' },
      ref: { en: 'SATHEE Stenographer exam pattern page, computer based exam table', hi: 'SATHEE स्टेनोग्राफ़र परीक्षा पैटर्न पेज, कंप्यूटर आधारित परीक्षा तालिका' },
      url: pattern,
    },
    {
      label: { en: 'Skill test in stenography', hi: 'स्टेनोग्राफ़ी कौशल परीक्षा' },
      value: { en: 'For shortlisted candidates: one 10-minute dictation in English or Hindi, at 100 words a minute for Grade C and 80 words a minute for Grade D. Transcription time: Grade C 40 minutes in English, 55 in Hindi; Grade D 50 minutes in English, 65 in Hindi.', hi: 'चुने गए उम्मीदवारों के लिए: अंग्रेज़ी या हिंदी में 10 मिनट का एक डिक्टेशन, ग्रेड C के लिए 100 शब्द प्रति मिनट और ग्रेड D के लिए 80 शब्द प्रति मिनट। ट्रांसक्रिप्शन का समय: ग्रेड C अंग्रेज़ी 40 मिनट, हिंदी 55 मिनट; ग्रेड D अंग्रेज़ी 50 मिनट, हिंदी 65 मिनट।' },
      ref: { en: 'SATHEE Stenographer exam pattern page, skill test', hi: 'SATHEE स्टेनोग्राफ़र परीक्षा पैटर्न पेज, कौशल परीक्षा' },
      url: pattern,
    },
    {
      label: { en: 'Age (2025 notice)', hi: 'आयु (2025 की अधिसूचना)' },
      value: { en: 'On 01-08-2025. Grade C: 18 to 30 years (born 02-08-1995 to 01-08-2007). Grade D: 18 to 27 years (born 02-08-1998 to 01-08-2007).', hi: '01-08-2025 को। ग्रेड C: 18 से 30 वर्ष (जन्म 02-08-1995 से 01-08-2007)। ग्रेड D: 18 से 27 वर्ष (जन्म 02-08-1998 से 01-08-2007)।' },
      ref: { en: 'SATHEE Stenographer eligibility page', hi: 'SATHEE स्टेनोग्राफ़र पात्रता पेज' },
      url: eligibility,
    },
  ],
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
      'SSC Stenographer Grade C and D is the Staff Selection Commission exam for stenographers. The computer based exam has 200 questions (50 reasoning, 50 general awareness and 100 English), 1 mark each, in 2 hours. A wrong answer costs 0.25 marks.',
      'Shortlisted candidates then take a stenography skill test: a 10-minute dictation at 100 words a minute for Grade C or 80 words a minute for Grade D, then a transcription of it.',
    ],
    hi: [
      'SSC स्टेनोग्राफ़र ग्रेड C और D कर्मचारी चयन आयोग की स्टेनोग्राफ़र भर्ती परीक्षा है। कंप्यूटर आधारित परीक्षा में 200 प्रश्न होते हैं (50 रीज़निंग, 50 सामान्य जागरूकता और 100 अंग्रेज़ी), हर प्रश्न 1 अंक का, 2 घंटे में। हर गलत उत्तर पर 0.25 अंक कटता है।',
      'चुने गए उम्मीदवार फिर स्टेनोग्राफ़ी कौशल परीक्षा देते हैं: ग्रेड C के लिए 100 शब्द प्रति मिनट या ग्रेड D के लिए 80 शब्द प्रति मिनट पर 10 मिनट का डिक्टेशन, फिर उसका ट्रांसक्रिप्शन।',
    ],
  },
  prepTips: {
    en: [
      'English is half of the paper (100 of 200 questions): practise grammar, vocabulary and reading every day.',
      'Shorthand speed takes months to build, so practise dictation daily alongside the written exam.',
      'Use our reasoning and general awareness sets with a timer: the paper gives 36 seconds a question on average.',
    ],
    hi: [
      'अंग्रेज़ी आधा पेपर है (200 में से 100 प्रश्न): रोज़ व्याकरण, शब्दावली और पढ़ने का अभ्यास करें।',
      'शॉर्टहैंड की रफ़्तार बनने में महीनों लगते हैं, इसलिए लिखित परीक्षा के साथ रोज़ डिक्टेशन का अभ्यास करें।',
      'हमारे रीज़निंग और सामान्य जागरूकता सेट टाइमर लगाकर करें: पेपर में औसतन 36 सेकंड प्रति प्रश्न मिलते हैं।',
    ],
  },
};
