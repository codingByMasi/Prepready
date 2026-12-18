// Exam pack: Kerala PSC Clerk (LDC) in various departments, from the Kerala PSC syllabus for Category Nos. 503/2023 and 504/2023.
const syllabusPdf = 'https://www.keralapsc.gov.in/sites/default/files/inline-files/23.%20L%20D%20Clerks.pdf';
const omr = 'https://keralapsc.gov.in/sites/default/files/inline-files/new-omr-instructionsENGLISH.pdf';

export default {
  id: 'kerala-psc-ldc',
  country: 'in',
  group: 'state',
  state: 'kerala',
  name: { en: 'Kerala PSC LDC', hi: 'केरल PSC LDC' },
  fullName: {
    en: 'Kerala PSC Clerk (Lower Division Clerk) in various departments, by the Kerala Public Service Commission',
    hi: 'केरल PSC क्लर्क (लोअर डिवीज़न क्लर्क), विभिन्न विभागों में, केरल लोक सेवा आयोग द्वारा',
  },
  // The syllabus gives marks for each part (100 in all) but not the number of questions or the time, and the regional
  // language part has no practice bank on the site. So: guide only, no mock.
  patternConfirmed: false,
  mock: false,
  minutes: null,
  marksPerQuestion: null,
  totalQuestions: null,
  totalMarks: 100,
  negative: { value: null, label: { en: '1/3 mark per wrong answer in Kerala PSC OMR tests (general instructions)', hi: 'केरल PSC की OMR परीक्षाओं में हर गलत उत्तर पर 1/3 अंक (सामान्य निर्देश)' } },
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Knowledge (50 marks)', hi: 'सामान्य ज्ञान (50 अंक)' }, questions: null },
    { subject: 'awareness', name: { en: 'Current Affairs (20 marks)', hi: 'समसामयिक घटनाएँ (20 अंक)' }, questions: null },
    { subject: 'maths', bank: ['maths', 'reasoning'], name: { en: 'Simple Arithmetic, Mental Ability and Observation (10 marks)', hi: 'सरल अंकगणित, मानसिक योग्यता और अवलोकन (10 अंक)' }, questions: null },
    { subject: 'english', name: { en: 'General English (10 marks)', hi: 'सामान्य अंग्रेज़ी (10 अंक)' }, questions: null },
    // Malayalam, Kannada and Tamil have no practice bank on the site.
    { subject: 'language', name: { en: 'Regional language: Malayalam, Kannada or Tamil (10 marks)', hi: 'क्षेत्रीय भाषा: मलयालम, कन्नड़ या तमिल (10 अंक)' }, questions: null },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'Kerala PSC, syllabus for Clerk (LDC) in various departments, Cat. Nos. 503/2023 and 504/2023', url: syllabusPdf },
  official: { name: { en: 'Kerala Public Service Commission, keralapsc.gov.in', hi: 'केरल लोक सेवा आयोग, keralapsc.gov.in' }, url: 'https://www.keralapsc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Marks by part', hi: 'भाग के अनुसार अंक' },
      value: {
        en: 'General Knowledge 50, Current Affairs 20, Simple Arithmetic and Mental Ability 10, General English 10, Regional language (Malayalam, Kannada or Tamil) 10: 100 marks in all. Questions may also come from other topics at the level of the education needed for the post.',
        hi: 'सामान्य ज्ञान 50, समसामयिक घटनाएँ 20, सरल अंकगणित और मानसिक योग्यता 10, सामान्य अंग्रेज़ी 10, क्षेत्रीय भाषा (मलयालम, कन्नड़ या तमिल) 10: कुल 100 अंक। पद के लिए ज़रूरी शिक्षा के स्तर के दूसरे विषयों से भी प्रश्न आ सकते हैं।',
      },
      ref: { en: 'LDC syllabus, Cat. Nos. 503/2023 and 504/2023, parts I to V', hi: 'LDC पाठ्यक्रम, श्रेणी संख्या 503/2023 और 504/2023, भाग I से V' },
      url: syllabusPdf,
    },
    {
      label: { en: 'Negative marking in OMR tests', hi: 'OMR परीक्षाओं में नेगेटिव मार्किंग' },
      value: {
        en: 'Kerala PSC\'s instructions for OMR tests say each wrong answer loses 1/3 mark, and marking more than one answer or changing a marked answer also gives negative marks.',
        hi: 'केरल PSC के OMR परीक्षा निर्देशों के अनुसार हर गलत उत्तर पर 1/3 अंक कटता है, और एक से ज़्यादा उत्तर भरने या भरा हुआ उत्तर बदलने पर भी नेगेटिव अंक मिलते हैं।',
      },
      ref: { en: 'Instructions to candidates appearing for OMR test, items 16 and 17', hi: 'OMR परीक्षा देने वाले उम्मीदवारों के निर्देश, बिंदु 16 और 17' },
      url: omr,
    },
  ],
  notConfirmed: {
    en: [
      'Number of questions in each part and the time allowed: the syllabus gives only marks, and we could not read a notification or exam programme that states them.',
      'Negative marking: the 1/3 mark rule is from Kerala PSC\'s general OMR instructions, which do not name this exam. Check your admit card.',
      'Age, education, posts and dates: the LDC notification (Cat. Nos. 503/2023 and 504/2023) was not read, and we did not find a newer LDC notification.',
    ],
    hi: [
      'हर भाग में प्रश्नों की संख्या और समय: पाठ्यक्रम केवल अंक देता है, और इन्हें बताने वाली अधिसूचना या परीक्षा कार्यक्रम हम नहीं पढ़ सके।',
      'नेगेटिव मार्किंग: 1/3 अंक का नियम केरल PSC के सामान्य OMR निर्देशों से है, जिनमें इस परीक्षा का नाम नहीं है। अपना प्रवेश पत्र देखें।',
      'आयु, शिक्षा, पद और तिथियाँ: LDC अधिसूचना (श्रेणी संख्या 503/2023 और 504/2023) नहीं पढ़ी गई, और कोई नई LDC अधिसूचना नहीं मिली।',
    ],
  },
  syllabus: [
    {
      name: { en: 'General Knowledge (50 marks)', hi: 'सामान्य ज्ञान (50 अंक)' },
      topics: {
        en: [
          'History (5 marks): Kerala and Indian history, freedom movement, world revolutions, UN and other international bodies',
          'Geography (5 marks): physical features of India and Kerala, climate, rivers, natural resources, transport',
          'Economics (5 marks): planning, NITI Aayog, economic reforms, agriculture, Green Revolution',
          'Indian Constitution (5 marks): amendments, fundamental rights and duties, Panchayati Raj, Union, State and Concurrent lists',
          'Kerala administration (5 marks): state civil service, constitutional bodies, commissions, disaster management, social welfare',
          'Biology and public health (6 marks): human body, vitamins and minerals, communicable and lifestyle diseases, ecology',
          'Physics (3 marks): units and measurement, laws of motion, light, sound, force, gravitation, heat, power',
          'Chemistry (3 marks): atoms and molecules, periodic table, chemical reactions, acids, bases, pH',
          'Arts, sports, literature and culture (5 marks): Kerala art forms, sports and Olympics, Malayalam literature, cinema, festivals',
          'Computer basics (3 marks): hardware, software, networks, internet, cyber crimes and laws',
          'Important laws (5 marks): RTI Act, consumer protection, protection of women and children (POCSO, Domestic Violence Act)',
        ],
        hi: [
          'इतिहास (5 अंक): केरल और भारत का इतिहास, स्वतंत्रता आंदोलन, विश्व की क्रांतियाँ, संयुक्त राष्ट्र और दूसरी अंतरराष्ट्रीय संस्थाएँ',
          'भूगोल (5 अंक): भारत और केरल की भौतिक विशेषताएँ, जलवायु, नदियाँ, प्राकृतिक संसाधन, परिवहन',
          'अर्थशास्त्र (5 अंक): योजना, नीति आयोग, आर्थिक सुधार, कृषि, हरित क्रांति',
          'भारतीय संविधान (5 अंक): संशोधन, मौलिक अधिकार और कर्तव्य, पंचायती राज, संघ, राज्य और समवर्ती सूचियाँ',
          'केरल का प्रशासन (5 अंक): राज्य सिविल सेवा, संवैधानिक संस्थाएँ, आयोग, आपदा प्रबंधन, समाज कल्याण',
          'जीव विज्ञान और जन स्वास्थ्य (6 अंक): मानव शरीर, विटामिन और खनिज, संक्रामक और जीवनशैली रोग, पारिस्थितिकी',
          'भौतिकी (3 अंक): मात्रक और मापन, गति के नियम, प्रकाश, ध्वनि, बल, गुरुत्वाकर्षण, ऊष्मा, शक्ति',
          'रसायन (3 अंक): परमाणु और अणु, आवर्त सारणी, रासायनिक अभिक्रियाएँ, अम्ल, क्षार, pH',
          'कला, खेल, साहित्य और संस्कृति (5 अंक): केरल की कलाएँ, खेल और ओलंपिक, मलयालम साहित्य, सिनेमा, त्योहार',
          'कंप्यूटर की मूल बातें (3 अंक): हार्डवेयर, सॉफ़्टवेयर, नेटवर्क, इंटरनेट, साइबर अपराध और कानून',
          'महत्वपूर्ण कानून (5 अंक): सूचना का अधिकार अधिनियम, उपभोक्ता संरक्षण, महिलाओं और बच्चों की सुरक्षा (POCSO, घरेलू हिंसा अधिनियम)',
        ],
      },
    },
    {
      name: { en: 'Simple Arithmetic, Mental Ability and Observation (10 marks)', hi: 'सरल अंकगणित, मानसिक योग्यता और अवलोकन (10 अंक)' },
      topics: {
        en: [
          'Simple arithmetic (5 marks): numbers, fractions, percentage, profit and loss, interest, ratio, time and distance, time and work, average, exponents, mensuration, progressions',
          'Mental ability and observation (5 marks): series, mathematical signs, analogy, odd one out, coding and decoding, family relations, direction sense, clock and calendar, clerical ability',
        ],
        hi: [
          'सरल अंकगणित (5 अंक): संख्याएँ, भिन्न, प्रतिशत, लाभ और हानि, ब्याज, अनुपात, समय और दूरी, समय और काम, औसत, घातांक, क्षेत्रमिति, श्रेढ़ी',
          'मानसिक योग्यता और अवलोकन (5 अंक): श्रृंखला, गणितीय चिह्न, सादृश्य, विषम को चुनना, कूटलेखन और कूटवाचन, पारिवारिक संबंध, दिशा ज्ञान, घड़ी और कैलेंडर, लिपिकीय योग्यता',
        ],
      },
    },
    {
      name: { en: 'General English (10 marks)', hi: 'सामान्य अंग्रेज़ी (10 अंक)' },
      topics: {
        en: [
          'Grammar (5 marks): types of sentences, parts of speech, subject-verb agreement, articles, tenses, prepositions, voice, direct and indirect speech, correction of sentences, degrees of comparison',
          'Vocabulary (5 marks): synonyms, antonyms, phrasal verbs, idioms, one-word substitutes, words often confused, spelling, abbreviations',
        ],
        hi: [
          'व्याकरण (5 अंक): वाक्यों के प्रकार, शब्द-भेद, कर्ता-क्रिया का मेल, आर्टिकल, काल, पूर्वसर्ग, वाच्य, प्रत्यक्ष और अप्रत्यक्ष कथन, वाक्य सुधार, तुलना की अवस्थाएँ',
          'शब्द भंडार (5 अंक): समानार्थी, विलोम, फ्रेज़ल वर्ब, मुहावरे, एक शब्द में उत्तर, मिलते-जुलते शब्द, वर्तनी, संक्षिप्त रूप',
        ],
      },
    },
  ],
  syllabusSource: { name: 'Kerala PSC, syllabus for Clerk (LDC) in various departments, Cat. Nos. 503/2023 and 504/2023', url: syllabusPdf },
  intro: {
    en: [
      'The Lower Division Clerk (LDC) exam of the Kerala Public Service Commission fills clerk posts in many Kerala government departments. This guide follows the official syllabus for Category Nos. 503/2023 and 504/2023.',
      'The syllabus gives 100 marks: General Knowledge 50, Current Affairs 20, and 10 each for Simple Arithmetic and Mental Ability, General English and a regional language (Malayalam, Kannada or Tamil). Kerala PSC\'s general OMR instructions take off 1/3 mark for each wrong answer.',
    ],
    hi: [
      'केरल लोक सेवा आयोग की लोअर डिवीज़न क्लर्क (LDC) परीक्षा से केरल सरकार के कई विभागों में क्लर्क के पद भरे जाते हैं। यह गाइड श्रेणी संख्या 503/2023 और 504/2023 के आधिकारिक पाठ्यक्रम पर आधारित है।',
      'पाठ्यक्रम 100 अंक देता है: सामान्य ज्ञान 50, समसामयिक घटनाएँ 20, और सरल अंकगणित व मानसिक योग्यता, सामान्य अंग्रेज़ी और एक क्षेत्रीय भाषा (मलयालम, कन्नड़ या तमिल) के 10-10। केरल PSC के सामान्य OMR निर्देशों के अनुसार हर गलत उत्तर पर 1/3 अंक कटता है।',
    ],
  },
  prepTips: {
    en: [
      'General Knowledge and Current Affairs are 70 of the 100 marks, so give them most of your time, with special care for Kerala history, geography, administration and culture.',
      'Read a Kerala newspaper every day for the 20 marks of current affairs.',
      'Use the polity, history, geography and science sets here for the national topics, and the percentage, interest, series and coding sets for the 10 marks of arithmetic and mental ability.',
      'A wrong answer costs 1/3 mark under Kerala PSC\'s OMR rules, so leave a question blank when you are only guessing.',
    ],
    hi: [
      'सामान्य ज्ञान और समसामयिक घटनाएँ 100 में से 70 अंक हैं, इसलिए इन्हें सबसे ज़्यादा समय दें, खासकर केरल का इतिहास, भूगोल, प्रशासन और संस्कृति।',
      'समसामयिक घटनाओं के 20 अंकों के लिए रोज़ केरल का एक अख़बार पढ़ें।',
      'राष्ट्रीय विषयों के लिए यहाँ के राजव्यवस्था, इतिहास, भूगोल और विज्ञान के सेट करें, और अंकगणित व मानसिक योग्यता के 10 अंकों के लिए प्रतिशत, ब्याज, श्रृंखला और कूटलेखन के सेट।',
      'केरल PSC के OMR नियमों में गलत उत्तर पर 1/3 अंक कटता है, इसलिए जब केवल अनुमान हो तो प्रश्न खाली छोड़ दें।',
    ],
  },
};
