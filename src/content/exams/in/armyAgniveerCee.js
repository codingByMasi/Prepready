// Exam pack: Indian Army Agniveer online Common Entrance Exam (CEE), from the Agniveer recruiting year 2027 notification of ARO Secunderabad.
const notice = 'https://www.telangana.gov.in/wp-content/uploads/2026/02/Recruitment-Notification-for-AGNIVEER-2027.pdf';

export default {
  id: 'army-agniveer-cee',
  country: 'in',
  group: 'defence',
  name: { en: 'Army Agniveer CEE', hi: 'सेना अग्निवीर CEE' },
  fullName: {
    en: 'Indian Army Agniveer online Common Entrance Exam (CEE), Phase I of Agniveer recruitment',
    hi: 'भारतीय सेना अग्निवीर ऑनलाइन सामान्य प्रवेश परीक्षा (CEE), अग्निवीर भर्ती का चरण I',
  },
  // The notification says a candidate answers 50 questions in one hour or 100 questions in two hours "as per category",
  // without saying which category gets which, and gives no subject split and no negative marking rule. So: guide only.
  patternConfirmed: false,
  mock: false,
  minutes: null,
  marksPerQuestion: null,
  totalQuestions: null,
  totalMarks: null,
  negative: { value: null, label: { en: 'not stated in the notification (nil marks for an unanswered question)', hi: 'अधिसूचना में नहीं बताया गया (छोड़े गए प्रश्न पर शून्य अंक)' } },
  sections: [
    { subject: 'awareness', name: { en: 'Online CEE (the notification does not split the questions by subject)', hi: 'ऑनलाइन CEE (अधिसूचना प्रश्नों को विषय के अनुसार नहीं बाँटती)' }, questions: null },
  ],
  source: { name: 'Indian Army, Army Recruiting Office Secunderabad, Agniveer recruiting year 2027 notification (copy on telangana.gov.in), clause 21', url: notice },
  official: { name: { en: 'Indian Army recruitment, joinindianarmy.nic.in', hi: 'भारतीय सेना भर्ती, joinindianarmy.nic.in' }, url: 'https://www.joinindianarmy.nic.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Online CEE (Phase I)', hi: 'ऑनलाइन CEE (चरण I)' },
      value: {
        en: 'Objective multiple-choice test in 13 languages. Depending on the category you apply for, you answer 50 questions in one hour or 100 questions in two hours. Full marks for every right answer and nil marks for an unanswered question. Marks are normalised across sessions.',
        hi: '13 भाषाओं में वस्तुनिष्ठ बहुविकल्पीय परीक्षा। जिस श्रेणी के लिए आवेदन किया है, उसके अनुसार एक घंटे में 50 प्रश्न या दो घंटे में 100 प्रश्न। हर सही उत्तर पर पूरे अंक और छोड़े गए प्रश्न पर शून्य अंक। अलग-अलग सत्रों के अंकों का सामान्यीकरण होता है।',
      },
      ref: { en: '2027 notification, clauses 20, 21.7 to 21.10 (page 12)', hi: '2027 की अधिसूचना, खंड 20, 21.7 से 21.10 (पेज 12)' },
      url: notice,
    },
    {
      label: { en: 'Clerk / Store Keeper Technical', hi: 'क्लर्क / स्टोर कीपर टेक्निकल' },
      value: {
        en: 'A typing test is held during the CEE. 30 words a minute in English is desirable, and you must qualify it to be called to Phase II.',
        hi: 'CEE के दौरान टाइपिंग टेस्ट होता है। अंग्रेज़ी में 30 शब्द प्रति मिनट अपेक्षित है, और चरण II में बुलाए जाने के लिए इसमें पास होना ज़रूरी है।',
      },
      ref: { en: '2027 notification, clause 21.9', hi: '2027 की अधिसूचना, खंड 21.9' },
      url: notice,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: { en: 'Born between 01 Jul 2005 and 01 Jul 2009, both days included (17½ to 22 years).', hi: '01 जुलाई 2005 और 01 जुलाई 2009 के बीच जन्म, दोनों दिन शामिल (17½ से 22 वर्ष)।' },
      ref: { en: '2027 notification, clause 2', hi: '2027 की अधिसूचना, खंड 2' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: {
        en: 'Agniveer GD: Class 10 with 45% in aggregate and at least 33% in each subject. Technical: 10+2 science with Physics, Maths and English, 50% in aggregate (or listed ITI and diploma routes). Clerk / Store Keeper Technical: 10+2 in any stream with 60% in aggregate and 50% in each subject. Tradesmen: simple Class 10 or Class 8 pass, by trade.',
        hi: 'अग्निवीर GD: कक्षा 10, कुल 45% और हर विषय में कम से कम 33%। टेक्निकल: भौतिकी, गणित और अंग्रेज़ी के साथ 10+2 विज्ञान, कुल 50% (या बताए गए ITI और डिप्लोमा रास्ते)। क्लर्क / स्टोर कीपर टेक्निकल: किसी भी स्ट्रीम में 10+2, कुल 60% और हर विषय में 50%। ट्रेड्समैन: ट्रेड के अनुसार साधारण कक्षा 10 या कक्षा 8 पास।',
      },
      ref: { en: '2027 notification, clauses 1.1 to 1.4', hi: '2027 की अधिसूचना, खंड 1.1 से 1.4' },
      url: notice,
    },
    {
      label: { en: 'Phase II: running and pull-ups', hi: 'चरण II: दौड़ और पुल-अप' },
      value: {
        en: '1.6 km run: up to 5 min 30 sec earns 60 marks, down to 24 marks for 6 min 01 sec to 6 min 15 sec. Pull-ups: 10 earn 40 marks, down to 21 marks for 7. Technical and Clerk / Store Keeper Technical candidates must qualify in all tests.',
        hi: '1.6 किमी दौड़: 5 मिनट 30 सेकंड तक में 60 अंक, 6 मिनट 01 सेकंड से 6 मिनट 15 सेकंड में 24 अंक तक। पुल-अप: 10 पर 40 अंक, 7 पर 21 अंक तक। टेक्निकल और क्लर्क / स्टोर कीपर टेक्निकल उम्मीदवारों को सभी टेस्ट पास करने होते हैं।',
      },
      ref: { en: '2027 notification, clause 24.1 (page 15)', hi: '2027 की अधिसूचना, खंड 24.1 (पेज 15)' },
      url: notice,
    },
    {
      label: { en: 'Dates and fee (2027 year)', hi: 'तिथियाँ और शुल्क (वर्ष 2027)' },
      value: { en: 'Online registration 13 Feb 2026 to 01 Apr 2026; CEE tentatively 01 to 15 June 2026. Fee Rs 250 per category, plus bank charges.', hi: 'ऑनलाइन पंजीकरण 13 फ़रवरी 2026 से 01 अप्रैल 2026; CEE अस्थायी रूप से 01 से 15 जून 2026। शुल्क हर श्रेणी के लिए रु 250, साथ में बैंक शुल्क।' },
      ref: { en: '2027 notification, page 1 and clause 19.3', hi: '2027 की अधिसूचना, पेज 1 और खंड 19.3' },
      url: notice,
    },
    {
      label: { en: 'Service', hi: 'सेवा' },
      value: { en: 'Enrolment for four years under the Agnipath scheme. Up to 25% of each batch may be taken into the regular cadre; this is not guaranteed.', hi: 'अग्निपथ योजना में चार वर्ष के लिए भर्ती। हर बैच के 25% तक को नियमित कैडर में लिया जा सकता है; इसकी गारंटी नहीं है।' },
      ref: { en: '2027 notification, clauses 7 and 8', hi: '2027 की अधिसूचना, खंड 7 और 8' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'Which categories answer 50 questions in one hour and which answer 100 questions in two hours: the notification does not say.',
      'Subjects and the number of questions from each: not given in the notification.',
      'Negative marking: the marking clauses give full marks for a right answer and nil for an unanswered question, but say nothing about wrong answers.',
      'Height and chest differ by region: check the table in your own Army Recruiting Office\'s notification. This guide was made from the Secunderabad office\'s notification; joinindianarmy.nic.in could not be opened here.',
    ],
    hi: [
      'किन श्रेणियों में एक घंटे में 50 प्रश्न और किनमें दो घंटे में 100 प्रश्न होते हैं: अधिसूचना में नहीं बताया।',
      'विषय और हर विषय से प्रश्नों की संख्या: अधिसूचना में नहीं दी गई।',
      'नेगेटिव मार्किंग: अंकन वाले खंड सही उत्तर पर पूरे अंक और छोड़े गए प्रश्न पर शून्य अंक बताते हैं, पर गलत उत्तर के बारे में कुछ नहीं कहते।',
      'लंबाई और सीना क्षेत्र के अनुसार अलग हैं: अपने सेना भर्ती कार्यालय की अधिसूचना की तालिका देखें। यह गाइड सिकंदराबाद कार्यालय की अधिसूचना से बनी है; joinindianarmy.nic.in यहाँ नहीं खुल सका।',
    ],
  },
  intro: {
    en: [
      'The Agniveer Common Entrance Exam (CEE) is the online written test that starts Indian Army recruitment under the Agnipath scheme, for Agniveer General Duty, Technical, Clerk / Store Keeper Technical and Tradesmen. Those who clear it are called to the recruitment rally (Phase II).',
      'The notification says the test is objective, offered in 13 languages, with either 50 questions in one hour or 100 questions in two hours depending on your category. Every right answer gets full marks and an unanswered question gets nil.',
    ],
    hi: [
      'अग्निवीर सामान्य प्रवेश परीक्षा (CEE) ऑनलाइन लिखित परीक्षा है, जिससे अग्निपथ योजना में भारतीय सेना की भर्ती शुरू होती है: अग्निवीर जनरल ड्यूटी, टेक्निकल, क्लर्क / स्टोर कीपर टेक्निकल और ट्रेड्समैन के लिए। इसे पास करने वालों को भर्ती रैली (चरण II) में बुलाया जाता है।',
      'अधिसूचना के अनुसार परीक्षा वस्तुनिष्ठ है, 13 भाषाओं में, और श्रेणी के अनुसार एक घंटे में 50 प्रश्न या दो घंटे में 100 प्रश्न होते हैं। हर सही उत्तर पर पूरे अंक और छोड़े गए प्रश्न पर शून्य अंक मिलते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Read your own Army Recruiting Office\'s notification for your category: it decides your education, height and chest standards, and whether you take 50 or 100 questions.',
      'Use the practice tests on the joinindianarmy.nic.in portal, which the notification mentions, to get used to the online screen.',
      'The CEE is only Phase I. Start running and pull-ups early: in Phase II the 1.6 km run and pull-ups carry marks, and a faster run earns more.',
      'Clerk / Store Keeper Technical candidates should also practise typing in English towards 30 words a minute.',
    ],
    hi: [
      'अपनी श्रेणी के लिए अपने सेना भर्ती कार्यालय की अधिसूचना पढ़ें: उसी से आपकी शिक्षा, लंबाई और सीने के मानक तय होते हैं, और यह भी कि आपको 50 प्रश्न मिलेंगे या 100।',
      'ऑनलाइन स्क्रीन की आदत डालने के लिए joinindianarmy.nic.in पोर्टल के अभ्यास टेस्ट करें, जिनका ज़िक्र अधिसूचना में है।',
      'CEE केवल चरण I है। दौड़ और पुल-अप जल्दी शुरू करें: चरण II में 1.6 किमी दौड़ और पुल-अप के अंक हैं, और तेज़ दौड़ पर ज़्यादा अंक मिलते हैं।',
      'क्लर्क / स्टोर कीपर टेक्निकल उम्मीदवार अंग्रेज़ी में 30 शब्द प्रति मिनट तक टाइपिंग का अभ्यास भी करें।',
    ],
  },
};
