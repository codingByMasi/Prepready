// Exam pack: TNPSC Group 4 (Combined Civil Services Examination-IV), from TNPSC Notification No. 11/2026 and the Group IV syllabus.
const notice = 'https://tnpsc.gov.in/document/english/group_english.pdf';
const addendum = 'https://tnpsc.gov.in/Document/english/Addendum%20%2011B.pdf';
const agePress = 'https://www.tnpsc.gov.in/Document/PressEnglish/Press%20Release%20-%20Increase%20of%20Age%20Limit%20-%2004.11.2026-1.pdf';
const syllabusPdf = 'https://www.tnpsc.gov.in/static_pdf/syllabus/496_Group%20IV%20Syllabus.pdf';

export default {
  id: 'tnpsc-group-4',
  country: 'in',
  group: 'state',
  state: 'tamil-nadu',
  name: { en: 'TNPSC Group 4', hi: 'TNPSC ग्रुप 4' },
  fullName: {
    en: 'Tamil Nadu Combined Civil Services Examination-IV (Group IV Services), by TNPSC',
    hi: 'तमिलनाडु संयुक्त सिविल सेवा परीक्षा-IV (ग्रुप IV सेवाएँ), TNPSC द्वारा',
  },
  // The notice gives the questions and marks of each part, but Parts B and C share one marks cell and nothing is said
  // about negative marking. Part A is a Tamil test, which has no practice bank on the site. So: guide only, no mock.
  patternConfirmed: false,
  mock: false,
  minutes: 180,
  marksPerQuestion: null,
  totalQuestions: 200,
  totalMarks: 300,
  negative: { value: null, label: { en: 'not stated in the notice', hi: 'अधिसूचना में नहीं बताया गया' } },
  sections: [
    // Tamil has no practice bank on the site.
    { subject: 'language', name: { en: 'Part A: Tamil Eligibility-cum-Scoring Test (SSLC standard)', hi: 'भाग A: तमिल पात्रता-सह-अंक परीक्षा (SSLC स्तर)' }, questions: 100 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'Part B: General Studies (SSLC standard)', hi: 'भाग B: सामान्य अध्ययन (SSLC स्तर)' }, questions: 75 },
    { subject: 'maths', bank: ['maths', 'reasoning'], name: { en: 'Part C: Aptitude and Mental Ability (SSLC standard)', hi: 'भाग C: अभिरुचि और मानसिक योग्यता (SSLC स्तर)' }, questions: 25 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'TNPSC, Notification No. 11/2026 (Advertisement No. 747), dated 06.10.2026, para 6', url: notice },
  official: { name: { en: 'Tamil Nadu Public Service Commission, tnpsc.gov.in', hi: 'तमिलनाडु लोक सेवा आयोग, tnpsc.gov.in' }, url: 'https://www.tnpsc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam (2026 notice)', hi: 'लिखित परीक्षा (2026 की अधिसूचना)' },
      value: {
        en: 'One objective OMR paper of 3 hours: 200 questions for 300 marks. Part A, the Tamil test, has 100 questions for 150 marks. Part B (General Studies, 75 questions) and Part C (Aptitude and Mental Ability, 25 questions) carry 150 marks together.',
        hi: '3 घंटे का एक वस्तुनिष्ठ OMR प्रश्न पत्र: 300 अंक के 200 प्रश्न। भाग A, तमिल परीक्षा, में 150 अंक के 100 प्रश्न हैं। भाग B (सामान्य अध्ययन, 75 प्रश्न) और भाग C (अभिरुचि और मानसिक योग्यता, 25 प्रश्न) मिलाकर 150 अंक के हैं।',
      },
      ref: { en: 'Notification 11/2026, para 6 (scheme of examination)', hi: 'अधिसूचना 11/2026, पैरा 6 (परीक्षा योजना)' },
      url: notice,
    },
    {
      label: { en: 'Tamil test first', hi: 'पहले तमिल परीक्षा' },
      value: {
        en: 'Parts B and C are marked only if you score at least 40% (60 marks) in Part A. Then the marks of all three parts make your rank. Part A questions are in Tamil only; Parts B and C are in Tamil and English. You need at least 90 marks in all for selection.',
        hi: 'भाग B और C की जाँच तभी होती है जब भाग A में कम से कम 40% (60 अंक) आएँ। फिर तीनों भागों के अंक मिलाकर रैंक बनती है। भाग A के प्रश्न केवल तमिल में होते हैं; भाग B और C तमिल और अंग्रेज़ी में। चयन के लिए कुल कम से कम 90 अंक चाहिए।',
      },
      ref: { en: 'Notification 11/2026, paras 6 and 6.1', hi: 'अधिसूचना 11/2026, पैरा 6 और 6.1' },
      url: notice,
    },
    {
      label: { en: 'Option for some candidates with disability', hi: 'कुछ दिव्यांग उम्मीदवारों के लिए विकल्प' },
      value: {
        en: 'Candidates with a disability who studied only in English may take a General English paper (SSLC standard) in place of the Tamil test, with the same 40% (60 marks) minimum.',
        hi: 'जो दिव्यांग उम्मीदवार केवल अंग्रेज़ी में पढ़े हैं, वे तमिल परीक्षा की जगह सामान्य अंग्रेज़ी (SSLC स्तर) का प्रश्न पत्र दे सकते हैं, उसी 40% (60 अंक) न्यूनतम के साथ।',
      },
      ref: { en: 'Notification 11/2026, para 6.2', hi: 'अधिसूचना 11/2026, पैरा 6.2' },
      url: notice,
    },
    {
      label: { en: 'Vacancies and posts', hi: 'रिक्तियाँ और पद' },
      value: {
        en: '6,574 vacancies (tentative), in posts such as Village Administrative Officer, Junior Assistant, Typist, Steno-Typist, Bill Collector, Forest Guard and Forest Watcher.',
        hi: '6,574 रिक्तियाँ (अस्थायी), ग्राम प्रशासनिक अधिकारी, कनिष्ठ सहायक, टाइपिस्ट, स्टेनो-टाइपिस्ट, बिल कलेक्टर, वनरक्षक और वन चौकीदार जैसे पदों में।',
      },
      ref: { en: 'Notification 11/2026, paras 3 and 3.1', hi: 'अधिसूचना 11/2026, पैरा 3 और 3.1' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: {
        en: 'Different for each post. Many posts, such as Village Administrative Officer and several Junior Assistant posts, need an SSLC (Class 10) pass. Some Junior Assistant posts need a degree, a B.Com or a computer certificate, and Typist and Steno-Typist posts need typewriting (and shorthand) exams. Check the table for your post.',
        hi: 'हर पद के लिए अलग। कई पदों, जैसे ग्राम प्रशासनिक अधिकारी और कई कनिष्ठ सहायक पदों, के लिए SSLC (कक्षा 10) पास होना चाहिए। कुछ कनिष्ठ सहायक पदों के लिए डिग्री, B.Com या कंप्यूटर प्रमाणपत्र चाहिए, और टाइपिस्ट व स्टेनो-टाइपिस्ट पदों के लिए टाइपिंग (और शॉर्टहैंड) की परीक्षाएँ। अपने पद की तालिका देखें।',
      },
      ref: { en: 'Notification 11/2026, para 4.2 and its table', hi: 'अधिसूचना 11/2026, पैरा 4.2 और उसकी तालिका' },
      url: notice,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: {
        en: 'Counted on 01.07.2026 and different for each post and category. A TNPSC press release of 04.11.2026 says the upper age limit was raised by five years for all categories (G.O. No. 68 of 30.10.2026). Check the notification and its addenda for your post.',
        hi: '01.07.2026 को गिनी जाती है और हर पद व वर्ग के लिए अलग है। TNPSC की 04.11.2026 की प्रेस विज्ञप्ति के अनुसार सभी वर्गों के लिए ऊपरी आयु सीमा पाँच वर्ष बढ़ाई गई (30.10.2026 का G.O. संख्या 68)। अपने पद के लिए अधिसूचना और उसके परिशिष्ट देखें।',
      },
      ref: { en: 'Notification 11/2026, para 4.1; press release of 04.11.2026', hi: 'अधिसूचना 11/2026, पैरा 4.1; 04.11.2026 की प्रेस विज्ञप्ति' },
      url: agePress,
    },
    {
      label: { en: 'Dates (2026 cycle)', hi: 'तिथियाँ (2026 चक्र)' },
      value: {
        en: 'Notification and start of applications 06.10.2026. Last date first 05.11.2026, extended to 08.11.2026, 11.59 PM. Exam on 10.01.2027, 9.30 AM to 12.30 PM.',
        hi: 'अधिसूचना और आवेदन शुरू 06.10.2026। अंतिम तिथि पहले 05.11.2026, फिर 08.11.2026 रात 11.59 बजे तक बढ़ाई गई। परीक्षा 10.01.2027 को, सुबह 9.30 से दोपहर 12.30 बजे तक।',
      },
      ref: { en: 'Notification 11/2026, para 1.2; Addendum 11B/2026 dated 04.11.2026', hi: 'अधिसूचना 11/2026, पैरा 1.2; 04.11.2026 का परिशिष्ट 11B/2026' },
      url: addendum,
    },
  ],
  notConfirmed: {
    en: [
      'Negative marking: the notification says nothing about marks taken off for wrong answers. Read the instructions on your admit card and question paper.',
      'Marks for Part B and Part C on their own: the notification gives 150 marks for the two parts together, so marks per question for these parts are not shown.',
      'The new upper age limit for each post: the press release gives a five-year rise for all categories but no table, so no age numbers are shown here.',
    ],
    hi: [
      'नेगेटिव मार्किंग: अधिसूचना में गलत उत्तर पर अंक कटने के बारे में कुछ नहीं लिखा। अपने प्रवेश पत्र और प्रश्न पत्र के निर्देश पढ़ें।',
      'भाग B और भाग C के अलग-अलग अंक: अधिसूचना दोनों भागों के लिए मिलाकर 150 अंक देती है, इसलिए इन भागों के प्रति प्रश्न अंक नहीं दिखाए गए।',
      'हर पद की नई ऊपरी आयु सीमा: प्रेस विज्ञप्ति सभी वर्गों के लिए पाँच वर्ष की बढ़ोतरी बताती है पर तालिका नहीं देती, इसलिए यहाँ आयु के अंक नहीं दिखाए गए।',
    ],
  },
  syllabus: [
    {
      name: { en: 'General Studies (75 questions)', hi: 'सामान्य अध्ययन (75 प्रश्न)' },
      topics: {
        en: [
          'General Science (5 questions): universe, measurement, laws of motion, everyday physics, chemistry, life science, environment',
          'Geography (5 questions): location of the earth, physical features, climate, water and natural resources, agriculture, disasters, climate change',
          'History, Culture of India and Indian National Movement (10 questions)',
          'Indian Polity (15 questions): the Constitution, rights and duties, Union and State government, local government, judiciary, anti-corruption measures',
          'Indian Economy and Development Administration in Tamil Nadu (20 questions): planning, revenue, employment, agriculture, social issues, welfare schemes',
          'History, Culture, Heritage and Socio-Political Movements of Tamil Nadu (20 questions): Tamil history, Sangam literature, Thirukkural, freedom struggle, social reform',
        ],
        hi: [
          'सामान्य विज्ञान (5 प्रश्न): ब्रह्मांड, मापन, गति के नियम, रोज़ की भौतिकी, रसायन, जीव विज्ञान, पर्यावरण',
          'भूगोल (5 प्रश्न): पृथ्वी की स्थिति, भौतिक विशेषताएँ, जलवायु, जल और प्राकृतिक संसाधन, कृषि, आपदाएँ, जलवायु परिवर्तन',
          'भारत का इतिहास, संस्कृति और भारतीय राष्ट्रीय आंदोलन (10 प्रश्न)',
          'भारतीय राजव्यवस्था (15 प्रश्न): संविधान, अधिकार और कर्तव्य, संघ और राज्य सरकार, स्थानीय शासन, न्यायपालिका, भ्रष्टाचार-रोधी उपाय',
          'भारतीय अर्थव्यवस्था और तमिलनाडु में विकास प्रशासन (20 प्रश्न): योजना, राजस्व, रोज़गार, कृषि, सामाजिक मुद्दे, कल्याण योजनाएँ',
          'तमिलनाडु का इतिहास, संस्कृति, विरासत और सामाजिक-राजनीतिक आंदोलन (20 प्रश्न): तमिल इतिहास, संगम साहित्य, तिरुक्कुरल, स्वतंत्रता संग्राम, समाज सुधार',
        ],
      },
    },
    {
      name: { en: 'Aptitude and Mental Ability (25 questions)', hi: 'अभिरुचि और मानसिक योग्यता (25 प्रश्न)' },
      topics: {
        en: [
          'Aptitude (15 questions): simplification, percentage, HCF and LCM, ratio and proportion, simple and compound interest, area, volume, time and work',
          'Reasoning (10 questions): logical reasoning, puzzles, dice, visual reasoning, alphanumeric reasoning, number series',
        ],
        hi: [
          'अभिरुचि (15 प्रश्न): सरलीकरण, प्रतिशत, HCF और LCM, अनुपात और समानुपात, साधारण और चक्रवृद्धि ब्याज, क्षेत्रफल, आयतन, समय और काम',
          'तर्कशक्ति (10 प्रश्न): तार्किक तर्क, पहेलियाँ, पासा, दृश्य तर्क, अक्षर-संख्या तर्क, संख्या श्रृंखला',
        ],
      },
    },
    {
      name: { en: 'Tamil Eligibility-cum-Scoring Test (100 questions)', hi: 'तमिल पात्रता-सह-अंक परीक्षा (100 प्रश्न)' },
      topics: {
        en: ['Grammar (25 questions)', 'Vocabulary (15 questions)', 'Writing skills (15 questions)', 'Technical terms (10 questions)', 'Reading comprehension (15 questions)', 'Simple translation (5 questions)', 'Literature, Tamil scholars and their service to Tamil (15 questions)'],
        hi: ['व्याकरण (25 प्रश्न)', 'शब्द भंडार (15 प्रश्न)', 'लेखन कौशल (15 प्रश्न)', 'तकनीकी शब्द (10 प्रश्न)', 'पढ़कर समझना (15 प्रश्न)', 'सरल अनुवाद (5 प्रश्न)', 'साहित्य, तमिल विद्वान और तमिल की सेवा (15 प्रश्न)'],
      },
    },
  ],
  syllabusSource: { name: 'TNPSC, Group IV syllabus (SSLC standard), dated 12.12.2024', url: syllabusPdf },
  intro: {
    en: [
      'TNPSC Group 4 is the Tamil Nadu Public Service Commission exam for posts such as Village Administrative Officer, Junior Assistant, Typist and Bill Collector. The 2026 notification lists 6,574 vacancies (tentative), and the exam is set for 10 January 2027.',
      'It is one 3-hour OMR paper of 200 questions and 300 marks: a 100-question Tamil test, 75 questions of General Studies and 25 of Aptitude and Mental Ability. Your General Studies and Aptitude answers are marked only if you pass the Tamil test with 40%.',
    ],
    hi: [
      'TNPSC ग्रुप 4, तमिलनाडु लोक सेवा आयोग की परीक्षा है, जिससे ग्राम प्रशासनिक अधिकारी, कनिष्ठ सहायक, टाइपिस्ट और बिल कलेक्टर जैसे पद भरे जाते हैं। 2026 की अधिसूचना में 6,574 रिक्तियाँ (अस्थायी) हैं, और परीक्षा 10 जनवरी 2027 को तय है।',
      'यह 3 घंटे का एक OMR प्रश्न पत्र है, 200 प्रश्न और 300 अंक: 100 प्रश्न की तमिल परीक्षा, 75 प्रश्न सामान्य अध्ययन और 25 प्रश्न अभिरुचि और मानसिक योग्यता। सामान्य अध्ययन और अभिरुचि के उत्तर तभी जाँचे जाते हैं जब आप तमिल परीक्षा 40% से पास करें।',
    ],
  },
  prepTips: {
    en: [
      'Start with Tamil: the Tamil test is half the marks and you must score 40% in it before anything else counts. This site has no Tamil practice yet, so use Tamil Nadu school books for it.',
      'In General Studies, 40 of the 75 questions come from two units that name Tamil Nadu: Indian economy with development administration in Tamil Nadu, and the history, culture and movements of Tamil Nadu. Study the state along with India.',
      'Use the polity, history, geography and science sets here for the national parts, and the percentage, ratio, interest, time and work and number series sets for Aptitude.',
      'With 200 questions in 180 minutes you have under a minute a question, so practise with a timer.',
    ],
    hi: [
      'तमिल से शुरू करें: तमिल परीक्षा आधे अंकों की है और बाकी कुछ गिने जाने से पहले इसमें 40% लाना ज़रूरी है। इस साइट पर अभी तमिल का अभ्यास नहीं है, इसलिए इसके लिए तमिलनाडु की स्कूली किताबें पढ़ें।',
      'सामान्य अध्ययन के 75 में से 40 प्रश्न उन दो इकाइयों से हैं जिनमें तमिलनाडु का नाम है: भारतीय अर्थव्यवस्था और तमिलनाडु में विकास प्रशासन, और तमिलनाडु का इतिहास, संस्कृति और आंदोलन। राज्य को भारत के साथ पढ़ें।',
      'राष्ट्रीय भागों के लिए यहाँ के राजव्यवस्था, इतिहास, भूगोल और विज्ञान के सेट करें, और अभिरुचि के लिए प्रतिशत, अनुपात, ब्याज, समय और काम और संख्या श्रृंखला के सेट।',
      '180 मिनट में 200 प्रश्न का मतलब है एक प्रश्न के लिए एक मिनट से कम, इसलिए टाइमर लगाकर अभ्यास करें।',
    ],
  },
};
