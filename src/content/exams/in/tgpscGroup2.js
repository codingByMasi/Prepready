// Exam pack: Telangana Group-II Services written exam (Paper I shown as the pattern), from TSPSC Notification No. 28/2022 and its scheme and syllabus.
const notice = 'https://websitenew.tgpsc.gov.in/preview/RElSRUNUUkVDUlVJVE1FTlROT1RJLzIwMjItR1JPVVAtSUlfMjBTRVJWSUNFUy1OT1RJRk5fMjBGSU5BTDIwMjIxMjI5MjM0NzQxMjAyMzAxMTgxMDI2MjgucGRmr95v17a0y2d8i13v';
const scheme = 'https://websitenew.tgpsc.gov.in/preview/UFJFU1NOT1RFL0dyb3VwLUlJIFNjaGVtZSBhbmQgU3lsbGFidXMyMDIyMTIzMDE0Mzg0NC5wZGY=r95v17a0y2d8i13v';
const list = 'https://websitenew.tgpsc.gov.in/notifications';

export default {
  id: 'tgpsc-group-2',
  country: 'in',
  group: 'state',
  state: 'telangana',
  name: { en: 'TGPSC Group-II', hi: 'TGPSC ग्रुप-II' },
  fullName: {
    en: 'Telangana Group-II Services written exam, by the Telangana Public Service Commission (TGPSC, earlier TSPSC): Paper I shown below',
    hi: 'तेलंगाना ग्रुप-II सेवाएँ लिखित परीक्षा, तेलंगाना लोक सेवा आयोग (TGPSC, पहले TSPSC) द्वारा: नीचे पेपर I दिखाया गया है',
  },
  // The notice and scheme give four papers of 150 questions, 150 marks and 2½ hours each, but say nothing about
  // negative marking, so there is no mock test or marks calculator.
  patternConfirmed: false,
  mock: false,
  minutes: 150,
  marksPerQuestion: 1,
  totalQuestions: 150,
  totalMarks: 150,
  negative: { value: null, label: { en: 'not stated in the notice or the scheme', hi: 'अधिसूचना या योजना में नहीं बताया गया' } },
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'Paper I: General Studies and General Abilities', hi: 'पेपर I: सामान्य अध्ययन और सामान्य योग्यताएँ' }, questions: 150 },
  ],
  setsFrom: ['ssc-cgl', 'rrb-ntpc'],
  source: { name: 'TSPSC, Group-II scheme and syllabus (with Notification No. 28/2022)', url: scheme },
  official: { name: { en: 'Telangana Public Service Commission, websitenew.tgpsc.gov.in', hi: 'तेलंगाना लोक सेवा आयोग, websitenew.tgpsc.gov.in' }, url: 'https://websitenew.tgpsc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam: four papers', hi: 'लिखित परीक्षा: चार पेपर' },
      value: {
        en: 'Four objective papers, each 150 questions, 150 marks and 2½ hours: Paper I General Studies and General Abilities; Paper II History, Polity and Society; Paper III Economy and Development; Paper IV Telangana Movement and State Formation. Papers II to IV each have three sections of 50 questions. 600 marks in all. The exam is in English, Telugu and Urdu.',
        hi: 'चार वस्तुनिष्ठ पेपर, हर एक 150 प्रश्न, 150 अंक और 2½ घंटे: पेपर I सामान्य अध्ययन और सामान्य योग्यताएँ; पेपर II इतिहास, राजव्यवस्था और समाज; पेपर III अर्थव्यवस्था और विकास; पेपर IV तेलंगाना आंदोलन और राज्य गठन। पेपर II से IV में 50-50 प्रश्नों के तीन खंड हैं। कुल 600 अंक। परीक्षा अंग्रेज़ी, तेलुगु और उर्दू में होती है।',
      },
      ref: { en: 'Group-II scheme and syllabus; Notification 28/2022, Annexure III', hi: 'ग्रुप-II योजना और पाठ्यक्रम; अधिसूचना 28/2022, अनुलग्नक III' },
      url: scheme,
    },
    {
      label: { en: 'Minimum marks', hi: 'न्यूनतम अंक' },
      value: { en: 'OC, sportspersons and EWS at least 40%; BC at least 35%; SC, ST and persons with disability at least 30%.', hi: 'OC, खिलाड़ी और EWS कम से कम 40%; BC कम से कम 35%; SC, ST और दिव्यांग कम से कम 30%।' },
      ref: { en: 'Notification 28/2022, para IX(3)', hi: 'अधिसूचना 28/2022, पैरा IX(3)' },
      url: notice,
    },
    {
      label: { en: 'Latest notification read', hi: 'पढ़ी गई नवीनतम अधिसूचना' },
      value: {
        en: 'Notification No. 28/2022, dated 29/12/2022, for 783 posts. Applications ran from 18/01/2023 to 16/02/2023. The commission\'s notifications page lists no newer Group-II notification.',
        hi: 'अधिसूचना संख्या 28/2022, दिनांक 29/12/2022, 783 पदों के लिए। आवेदन 18/01/2023 से 16/02/2023 तक हुए। आयोग के अधिसूचना पेज पर इसके बाद की कोई ग्रुप-II अधिसूचना नहीं है।',
      },
      ref: { en: 'Notification 28/2022, para I(1) and I(2); TGPSC notifications page', hi: 'अधिसूचना 28/2022, पैरा I(1) और I(2); TGPSC अधिसूचना पेज' },
      url: list,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: {
        en: 'A bachelor\'s degree from a university in India for most posts. Some posts ask for a particular degree, for example law, or mathematics, economics or commerce, or social work or psychology. Check the table for your post.',
        hi: 'ज़्यादातर पदों के लिए भारत के किसी विश्वविद्यालय से स्नातक डिग्री। कुछ पदों के लिए खास डिग्री चाहिए, जैसे विधि, या गणित, अर्थशास्त्र या वाणिज्य, या समाज कार्य या मनोविज्ञान। अपने पद की तालिका देखें।',
      },
      ref: { en: 'Notification 28/2022, para I(6)', hi: 'अधिसूचना 28/2022, पैरा I(6)' },
      url: notice,
    },
    {
      label: { en: 'Age (28/2022)', hi: 'आयु (28/2022)' },
      value: {
        en: 'Counted on 01/07/2022: 18 to 44 years for most posts; 21 to 30 years for Prohibition and Excise Sub Inspector. Upper limits can be relaxed under the rules listed in the notification.',
        hi: '01/07/2022 को गिनी गई: ज़्यादातर पदों के लिए 18 से 44 वर्ष; मद्यनिषेध और आबकारी सब इंस्पेक्टर के लिए 21 से 30 वर्ष। अधिसूचना में दिए नियमों के अनुसार ऊपरी सीमा में छूट मिल सकती है।',
      },
      ref: { en: 'Notification 28/2022, para I(7)', hi: 'अधिसूचना 28/2022, पैरा I(7)' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'Municipal Commissioner Gr.III', hi: 'नगर आयुक्त ग्रेड III' },
      value: { en: 'Rs. 43,490 to 1,18,230', hi: 'रु. 43,490 से 1,18,230' },
      ref: { en: 'Notification 28/2022, para I(2), post 01', hi: 'अधिसूचना 28/2022, पैरा I(2), पद 01' },
      url: notice,
    },
    {
      label: { en: 'Assistant Commercial Tax Officer', hi: 'सहायक वाणिज्यिक कर अधिकारी' },
      value: { en: 'Rs. 42,300 to 1,15,270', hi: 'रु. 42,300 से 1,15,270' },
      ref: { en: 'Notification 28/2022, para I(2), post 02', hi: 'अधिसूचना 28/2022, पैरा I(2), पद 02' },
      url: notice,
    },
    {
      label: { en: 'Prohibition and Excise Sub Inspector', hi: 'मद्यनिषेध और आबकारी सब इंस्पेक्टर' },
      value: { en: 'Rs. 38,890 to 1,12,510', hi: 'रु. 38,890 से 1,12,510' },
      ref: { en: 'Notification 28/2022, para I(2), post 08', hi: 'अधिसूचना 28/2022, पैरा I(2), पद 08' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'Negative marking: neither the notification nor the scheme says anything about marks taken off for wrong answers.',
      'Any Group-II notification after 28/2022: none is listed on the commission\'s notifications page. A new notification may change posts, age, dates or the pattern.',
      'Exam dates and results of the 28/2022 round are not shown here.',
    ],
    hi: [
      'नेगेटिव मार्किंग: न अधिसूचना में और न योजना में गलत उत्तर पर अंक कटने के बारे में कुछ लिखा है।',
      '28/2022 के बाद की कोई ग्रुप-II अधिसूचना: आयोग के अधिसूचना पेज पर कोई नहीं है। नई अधिसूचना पद, आयु, तिथियाँ या पैटर्न बदल सकती है।',
      '28/2022 दौर की परीक्षा तिथियाँ और परिणाम यहाँ नहीं दिखाए गए।',
    ],
  },
  syllabus: [
    {
      name: { en: 'Paper I: General Studies and General Abilities', hi: 'पेपर I: सामान्य अध्ययन और सामान्य योग्यताएँ' },
      topics: {
        en: [
          'Current affairs: regional, national and international',
          'International relations and events',
          'General science; India\'s achievements in science and technology',
          'Environmental issues; disaster management (prevention and mitigation)',
          'World geography, Indian geography and geography of Telangana State',
          'History and cultural heritage of India',
          'Society, culture, heritage, arts and literature of Telangana',
          'Policies of Telangana State',
          'Social exclusion, rights issues and inclusive policies',
          'Logical reasoning; analytical ability and data interpretation',
          'Basic English (10th class standard)',
        ],
        hi: [
          'समसामयिक घटनाएँ: क्षेत्रीय, राष्ट्रीय और अंतरराष्ट्रीय',
          'अंतरराष्ट्रीय संबंध और घटनाएँ',
          'सामान्य विज्ञान; विज्ञान और प्रौद्योगिकी में भारत की उपलब्धियाँ',
          'पर्यावरण के मुद्दे; आपदा प्रबंधन (रोकथाम और न्यूनीकरण)',
          'विश्व भूगोल, भारतीय भूगोल और तेलंगाना राज्य का भूगोल',
          'भारत का इतिहास और सांस्कृतिक विरासत',
          'तेलंगाना का समाज, संस्कृति, विरासत, कला और साहित्य',
          'तेलंगाना राज्य की नीतियाँ',
          'सामाजिक बहिष्करण, अधिकारों के मुद्दे और समावेशी नीतियाँ',
          'तार्किक तर्क; विश्लेषण क्षमता और आँकड़ों की व्याख्या',
          'आधारभूत अंग्रेज़ी (10वीं कक्षा स्तर)',
        ],
      },
    },
  ],
  syllabusSource: { name: 'TSPSC, Group-II scheme and syllabus', url: scheme },
  intro: {
    en: [
      'Group-II is the Telangana Public Service Commission exam for posts such as Municipal Commissioner Gr.III, Assistant Commercial Tax Officer and Prohibition and Excise Sub Inspector. The latest notification we could read is No. 28/2022, for 783 posts.',
      'The written exam has four objective papers of 150 questions, 150 marks and 2½ hours each, 600 marks in all. The pattern table below shows Paper I, General Studies and General Abilities; the other three papers are listed under the facts.',
    ],
    hi: [
      'ग्रुप-II, तेलंगाना लोक सेवा आयोग की परीक्षा है, जिससे नगर आयुक्त ग्रेड III, सहायक वाणिज्यिक कर अधिकारी और मद्यनिषेध और आबकारी सब इंस्पेक्टर जैसे पद भरे जाते हैं। हम जो नवीनतम अधिसूचना पढ़ सके, वह संख्या 28/2022 है, 783 पदों के लिए।',
      'लिखित परीक्षा में चार वस्तुनिष्ठ पेपर हैं, हर एक 150 प्रश्न, 150 अंक और 2½ घंटे, कुल 600 अंक। नीचे की पैटर्न तालिका में पेपर I, सामान्य अध्ययन और सामान्य योग्यताएँ, दिखाया गया है; बाकी तीन पेपर तथ्यों में दिए गए हैं।',
    ],
  },
  prepTips: {
    en: [
      'Read the official syllabus of all four papers: three of them (history and society, economy, and the Telangana movement) need long reading, not just practice questions.',
      'Telangana runs through every paper, from its geography and policies in Paper I to the whole of Paper IV, so study the state along with India.',
      'Use the polity, history, geography and science sets here for Paper I, and the reasoning sets for its logical reasoning part.',
      'Each paper gives you 150 questions in 150 minutes, one minute a question, so practise with a timer.',
    ],
    hi: [
      'चारों पेपरों का आधिकारिक पाठ्यक्रम पढ़ें: उनमें से तीन (इतिहास और समाज, अर्थव्यवस्था, और तेलंगाना आंदोलन) के लिए लंबी पढ़ाई चाहिए, केवल अभ्यास प्रश्न नहीं।',
      'तेलंगाना हर पेपर में है, पेपर I के भूगोल और नीतियों से लेकर पूरे पेपर IV तक, इसलिए राज्य को भारत के साथ पढ़ें।',
      'पेपर I के लिए यहाँ के राजव्यवस्था, इतिहास, भूगोल और विज्ञान के सेट करें, और उसके तार्किक तर्क वाले भाग के लिए रीज़निंग के सेट।',
      'हर पेपर में 150 मिनट में 150 प्रश्न हैं, एक प्रश्न के लिए एक मिनट, इसलिए टाइमर लगाकर अभ्यास करें।',
    ],
  },
};
