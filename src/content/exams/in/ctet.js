// Exam pack: CTET (Central Teacher Eligibility Test) by CBSE, Paper I and Paper II, from the September 2026 information bulletin.
const bulletin = 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/05/202605111250310617.pdf';
const datesNotice = 'https://cdnbbsr.s3waas.gov.in/s3443dec3062d0286986e21dc0631734c9/uploads/2026/09/20260914325514446.pdf';

export default {
  id: 'ctet',
  country: 'in',
  group: 'teaching',
  name: { en: 'CTET', hi: 'CTET' },
  fullName: { en: 'Central Teacher Eligibility Test (CTET) by CBSE, Paper I (classes I to V) and Paper II (classes VI to VIII)', hi: 'केंद्रीय शिक्षक पात्रता परीक्षा (CTET), CBSE द्वारा, पेपर I (कक्षा I से V) और पेपर II (कक्षा VI से VIII)' },
  // The pattern is confirmed. Child Development and Pedagogy now has two practice sets, but Environmental Studies and the two languages have no practice bank, so there is no mock test.
  mock: false,
  minutes: 150,
  marksPerQuestion: 1,
  negative: { value: 0, label: { en: 'no negative marking', hi: 'कोई नेगेटिव मार्किंग नहीं' } },
  // Paper I is shown here. Paper II (classes VI to VIII) is described in the facts.
  sections: [
    { subject: 'pedagogy', name: { en: 'Child Development and Pedagogy', hi: 'बाल विकास एवं शिक्षाशास्त्र' }, questions: 30 },
    { subject: 'language', name: { en: 'Language I', hi: 'भाषा I' }, questions: 30 },
    { subject: 'language', name: { en: 'Language II', hi: 'भाषा II' }, questions: 30 },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 30 },
    { subject: 'evs', name: { en: 'Environmental Studies', hi: 'पर्यावरण अध्ययन' }, questions: 30 },
  ],
  source: { name: 'CBSE, CTET September 2026 information bulletin, section 7 and Appendix I', url: bulletin },
  official: { name: { en: 'Central Board of Secondary Education, ctet.nic.in', hi: 'केंद्रीय माध्यमिक शिक्षा बोर्ड, ctet.nic.in' }, url: 'https://ctet.nic.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Which paper', hi: 'कौन-सा पेपर' },
      value: { en: 'Paper I is for those who want to teach classes I to V. Paper II is for classes VI to VIII. To teach both levels, take both papers.', hi: 'पेपर I कक्षा I से V पढ़ाने वालों के लिए है। पेपर II कक्षा VI से VIII के लिए है। दोनों स्तर पढ़ाने के लिए दोनों पेपर देने होंगे।' },
      ref: { en: 'September 2026 bulletin, section 7', hi: 'सितंबर 2026 बुलेटिन, खंड 7' },
      url: bulletin,
    },
    {
      label: { en: 'Paper II pattern', hi: 'पेपर II का पैटर्न' },
      value: { en: '150 questions, 150 marks, 150 minutes: Child Development and Pedagogy 30, Language I 30, Language II 30, and either Mathematics and Science 60 or Social Studies/Social Science 60. Other teachers may take either of the two.', hi: '150 प्रश्न, 150 अंक, 150 मिनट: बाल विकास एवं शिक्षाशास्त्र 30, भाषा I 30, भाषा II 30, और गणित एवं विज्ञान 60 या सामाजिक अध्ययन/सामाजिक विज्ञान 60। अन्य शिक्षक इन दोनों में से कोई एक ले सकते हैं।' },
      ref: { en: 'September 2026 bulletin, section 7 and Appendix I', hi: 'सितंबर 2026 बुलेटिन, खंड 7 और परिशिष्ट I' },
      url: bulletin,
    },
    {
      label: { en: 'Marking', hi: 'अंक योजना' },
      value: { en: 'All questions are multiple choice with one mark each. There is no negative marking.', hi: 'सभी प्रश्न बहुविकल्पीय हैं और हर प्रश्न 1 अंक का है। कोई नेगेटिव मार्किंग नहीं है।' },
      ref: { en: 'September 2026 bulletin, section 7', hi: 'सितंबर 2026 बुलेटिन, खंड 7' },
      url: bulletin,
    },
    {
      label: { en: 'Pass mark', hi: 'पास होने के अंक' },
      value: { en: '60% or more is a CTET pass.', hi: '60% या उससे ज़्यादा अंक लाने पर CTET पास माना जाता है।' },
      ref: { en: 'September 2026 bulletin, section 9', hi: 'सितंबर 2026 बुलेटिन, खंड 9' },
      url: bulletin,
    },
    {
      label: { en: 'Certificate validity', hi: 'प्रमाणपत्र की वैधता' },
      value: { en: 'Valid for life for all categories. There is no limit on the number of attempts.', hi: 'सभी वर्गों के लिए आजीवन मान्य। प्रयासों की संख्या पर कोई रोक नहीं।' },
      ref: { en: 'September 2026 bulletin, section 11', hi: 'सितंबर 2026 बुलेटिन, खंड 11' },
      url: bulletin,
    },
    {
      label: { en: 'Languages', hi: 'भाषाएँ' },
      value: { en: 'You choose Language I and Language II from 27 languages. The two must be different.', hi: 'भाषा I और भाषा II, 27 भाषाओं में से चुनी जाती हैं। दोनों अलग होनी चाहिए।' },
      ref: { en: 'September 2026 bulletin, section 7 and Appendix IV', hi: 'सितंबर 2026 बुलेटिन, खंड 7 और परिशिष्ट IV' },
      url: bulletin,
    },
    {
      label: { en: 'Fee (2026 bulletin)', hi: 'शुल्क (2026 बुलेटिन)' },
      value: { en: 'General/OBC (NCL): Rs 1000 for one paper, Rs 1200 for both. SC/ST/Differently Abled: Rs 500 for one paper, Rs 600 for both. GST extra.', hi: 'सामान्य/OBC (NCL): एक पेपर ₹1000, दोनों पेपर ₹1200। SC/ST/दिव्यांग: एक पेपर ₹500, दोनों पेपर ₹600। GST अलग से।' },
      ref: { en: 'September 2026 bulletin, section 15', hi: 'सितंबर 2026 बुलेटिन, खंड 15' },
      url: bulletin,
    },
    {
      label: { en: 'Eligibility', hi: 'पात्रता' },
      value: { en: 'You need the minimum qualification set by NCTE for the level you choose. The bulletin names no age limit.', hi: 'चुने गए स्तर के लिए NCTE द्वारा तय न्यूनतम योग्यता चाहिए। बुलेटिन में कोई आयु सीमा नहीं दी गई है।' },
      ref: { en: 'September 2026 bulletin, section 6', hi: 'सितंबर 2026 बुलेटिन, खंड 6' },
      url: bulletin,
    },
    {
      label: { en: '22nd edition dates', hi: '22वें संस्करण की तारीख़ें' },
      value: { en: '12 and 13 December 2026 (CBSE notice of 14 September 2026).', hi: '12 और 13 दिसंबर 2026 (CBSE की 14 सितंबर 2026 की सूचना)।' },
      ref: { en: 'CBSE notice on exam dates for the 22nd edition of CTET', hi: 'CTET के 22वें संस्करण की परीक्षा तारीख़ों पर CBSE की सूचना' },
      url: datesNotice,
    },
  ],
  syllabus: [
    {
      name: { en: 'Paper I: Child Development and Pedagogy', hi: 'पेपर I: बाल विकास एवं शिक्षाशास्त्र' },
      topics: {
        en: ['Child Development (Primary School Child), 15 questions', 'Concept of Inclusive education and understanding children with special needs, 5 questions', 'Learning and Pedagogy, 10 questions'],
        hi: ['बाल विकास (प्राथमिक विद्यालय का बच्चा), 15 प्रश्न', 'समावेशी शिक्षा की अवधारणा और विशेष ज़रूरतों वाले बच्चों को समझना, 5 प्रश्न', 'अधिगम और शिक्षाशास्त्र, 10 प्रश्न'],
      },
    },
    {
      name: { en: 'Paper I: Language I and Language II', hi: 'पेपर I: भाषा I और भाषा II' },
      topics: {
        en: ['Comprehension, 15 questions each', 'Pedagogy of Language Development, 15 questions each'],
        hi: ['बोध (Comprehension), हर भाषा में 15 प्रश्न', 'भाषा विकास का शिक्षाशास्त्र, हर भाषा में 15 प्रश्न'],
      },
    },
    {
      name: { en: 'Paper I: Mathematics (15 content, 15 pedagogy questions)', hi: 'पेपर I: गणित (15 विषयवस्तु, 15 शिक्षाशास्त्र प्रश्न)' },
      topics: {
        en: ['Geometry', 'Shapes and Spatial Understanding', 'Solids around Us', 'Numbers', 'Addition and Subtraction', 'Multiplication', 'Division', 'Measurement', 'Weight', 'Time', 'Volume', 'Data Handling', 'Patterns', 'Money'],
        hi: ['ज्यामिति', 'आकृतियाँ और स्थानिक समझ', 'हमारे आसपास के ठोस', 'संख्याएँ', 'जोड़ और घटाव', 'गुणा', 'भाग', 'मापन', 'भार', 'समय', 'आयतन', 'आँकड़ों का प्रबंधन', 'पैटर्न', 'मुद्रा'],
      },
    },
    {
      name: { en: 'Paper I: Environmental Studies (15 content, 15 pedagogy questions)', hi: 'पेपर I: पर्यावरण अध्ययन (15 विषयवस्तु, 15 शिक्षाशास्त्र प्रश्न)' },
      topics: {
        en: ['Family and Friends: Relationships, Work and Play, Animals, Plants', 'Food', 'Shelter', 'Water', 'Travel', 'Things We Make and Do'],
        hi: ['परिवार और मित्र: संबंध, काम और खेल, जानवर, पौधे', 'भोजन', 'आवास', 'जल', 'यात्रा', 'चीज़ें जो हम बनाते और करते हैं'],
      },
    },
    {
      name: { en: 'Paper II: Mathematics', hi: 'पेपर II: गणित' },
      topics: {
        en: ['Knowing our Numbers', 'Playing with Numbers', 'Whole Numbers', 'Negative Numbers and Integers', 'Fractions', 'Introduction to Algebra', 'Ratio and Proportion', 'Basic geometrical ideas (2-D)', 'Understanding Elementary Shapes (2-D and 3-D)', 'Symmetry (reflection)', 'Construction', 'Mensuration', 'Data handling'],
        hi: ['अपनी संख्याओं को जानना', 'संख्याओं के साथ खेलना', 'पूर्ण संख्याएँ', 'ऋणात्मक संख्याएँ और पूर्णांक', 'भिन्न', 'बीजगणित का परिचय', 'अनुपात और समानुपात', 'मूल ज्यामितीय अवधारणाएँ (2-D)', 'प्रारंभिक आकारों को समझना (2-D और 3-D)', 'सममिति (परावर्तन)', 'रचना', 'क्षेत्रमिति', 'आँकड़ों का प्रबंधन'],
      },
    },
    {
      name: { en: 'Paper II: Science', hi: 'पेपर II: विज्ञान' },
      topics: {
        en: ['Food', 'Materials', 'The World of the Living', 'Moving Things, People and Ideas', 'How things work', 'Natural Phenomena', 'Natural Resources'],
        hi: ['भोजन', 'पदार्थ', 'सजीवों का संसार', 'गतिशील वस्तुएँ, लोग और विचार', 'चीज़ें कैसे काम करती हैं', 'प्राकृतिक घटनाएँ', 'प्राकृतिक संसाधन'],
      },
    },
    {
      name: { en: 'Paper II: Social Studies/Social Science, History (40 content questions shared by History, Geography and Social and Political Life)', hi: 'पेपर II: सामाजिक अध्ययन/सामाजिक विज्ञान, इतिहास (इतिहास, भूगोल और सामाजिक व राजनीतिक जीवन के कुल 40 विषयवस्तु प्रश्न)' },
      topics: {
        en: ['When, Where and How', 'The Earliest Societies', 'The First Farmers and Herders', 'The First Cities', 'Early States', 'New Ideas', 'The First Empire', 'Contacts with Distant Lands', 'Political Developments', 'Culture and Science', 'New Kings and Kingdoms', 'Sultans of Delhi', 'Architecture', 'Creation of an Empire', 'Social Change', 'Regional Cultures', 'The Establishment of Company Power', 'Rural Life and Society', 'Colonialism and Tribal Societies', 'The Revolt of 1857-58', 'Women and Reform', 'Challenging the Caste System', 'The Nationalist Movement', 'India After Independence'],
        hi: ['कब, कहाँ और कैसे', 'सबसे पुराने समाज', 'पहले किसान और पशुपालक', 'पहले नगर', 'आरंभिक राज्य', 'नए विचार', 'पहला साम्राज्य', 'दूर देशों से संपर्क', 'राजनीतिक घटनाक्रम', 'संस्कृति और विज्ञान', 'नए राजा और राज्य', 'दिल्ली के सुल्तान', 'स्थापत्य कला', 'एक साम्राज्य का निर्माण', 'सामाजिक परिवर्तन', 'क्षेत्रीय संस्कृतियाँ', 'कंपनी की सत्ता की स्थापना', 'ग्रामीण जीवन और समाज', 'उपनिवेशवाद और आदिवासी समाज', '1857-58 का विद्रोह', 'महिलाएँ और सुधार', 'जाति व्यवस्था को चुनौती', 'राष्ट्रीय आंदोलन', 'स्वतंत्रता के बाद का भारत'],
      },
    },
    {
      name: { en: 'Paper II: Social Studies/Social Science, Geography', hi: 'पेपर II: सामाजिक अध्ययन/सामाजिक विज्ञान, भूगोल' },
      topics: {
        en: ['Geography as a social study and as a science', 'Planet: Earth in the solar system', 'Globe', 'Environment in its totality: natural and human environment', 'Air', 'Water', 'Human Environment: settlement, transport and communication', 'Resources: Types (Natural and Human)', 'Agriculture'],
        hi: ['सामाजिक अध्ययन और विज्ञान के रूप में भूगोल', 'ग्रह: सौरमंडल में पृथ्वी', 'ग्लोब', 'संपूर्ण पर्यावरण: प्राकृतिक और मानवीय पर्यावरण', 'वायु', 'जल', 'मानवीय पर्यावरण: बस्ती, परिवहन और संचार', 'संसाधन: प्रकार (प्राकृतिक और मानवीय)', 'कृषि'],
      },
    },
    {
      name: { en: 'Paper II: Social Studies/Social Science, Social and Political Life', hi: 'पेपर II: सामाजिक अध्ययन/सामाजिक विज्ञान, सामाजिक और राजनीतिक जीवन' },
      topics: {
        en: ['Diversity', 'Government', 'Local Government', 'Making a Living', 'Democracy', 'State Government', 'Understanding Media', 'Unpacking Gender', 'The Constitution', 'Parliamentary Government', 'The Judiciary', 'Social Justice and the Marginalised'],
        hi: ['विविधता', 'सरकार', 'स्थानीय सरकार', 'आजीविका कमाना', 'लोकतंत्र', 'राज्य सरकार', 'मीडिया को समझना', 'जेंडर (लिंग) को समझना', 'संविधान', 'संसदीय सरकार', 'न्यायपालिका', 'सामाजिक न्याय और हाशिये के लोग'],
      },
    },
    {
      name: { en: 'Paper II: Social Studies/Social Science, Pedagogical issues (20 questions)', hi: 'पेपर II: सामाजिक अध्ययन/सामाजिक विज्ञान, शिक्षाशास्त्रीय मुद्दे (20 प्रश्न)' },
      topics: {
        en: ['Concept and Nature of Social Science/Social Studies', 'Class Room Processes, activities and discourse', 'Developing Critical thinking', 'Enquiry/Empirical Evidence', 'Problems of teaching Social Science/Social Studies', 'Sources: Primary and Secondary', 'Projects Work', 'Evaluation'],
        hi: ['सामाजिक विज्ञान/सामाजिक अध्ययन की अवधारणा और प्रकृति', 'कक्षा की प्रक्रियाएँ, गतिविधियाँ और विमर्श', 'आलोचनात्मक सोच का विकास', 'जाँच-पड़ताल/अनुभवजन्य साक्ष्य', 'सामाजिक विज्ञान/सामाजिक अध्ययन पढ़ाने की समस्याएँ', 'स्रोत: प्राथमिक और द्वितीयक', 'परियोजना कार्य', 'मूल्यांकन'],
      },
    },
  ],
  syllabusSource: { name: 'CBSE, CTET September 2026 information bulletin, Appendix I', url: bulletin },
  intro: {
    en: [
      'CTET is the Central Teacher Eligibility Test, run by the Central Board of Secondary Education (CBSE). Paper I is for teaching classes I to V and Paper II for classes VI to VIII. Each paper has 150 one-mark questions in 150 minutes, with no negative marking.',
      'A score of 60% or more is a pass, and the certificate is valid for life. The 22nd edition was set for 12 and 13 December 2026. Half of the Mathematics and Environmental Studies questions in Paper I test how to teach the subject, not only the subject itself.',
    ],
    hi: [
      'CTET केंद्रीय शिक्षक पात्रता परीक्षा है, जिसे केंद्रीय माध्यमिक शिक्षा बोर्ड (CBSE) कराता है। पेपर I कक्षा I से V पढ़ाने के लिए और पेपर II कक्षा VI से VIII के लिए है। हर पेपर में 150 मिनट में 1-1 अंक के 150 प्रश्न होते हैं और कोई नेगेटिव मार्किंग नहीं है।',
      '60% या उससे ज़्यादा अंक पर पास माना जाता है और प्रमाणपत्र आजीवन मान्य है। 22वाँ संस्करण 12 और 13 दिसंबर 2026 को तय था। पेपर I में गणित और पर्यावरण अध्ययन के आधे प्रश्न यह जाँचते हैं कि विषय कैसे पढ़ाया जाए, सिर्फ़ विषय नहीं।',
    ],
  },
  prepTips: {
    en: [
      'There is no negative marking, so answer every question.',
      'Pedagogy carries a large share: Child Development and Pedagogy is 30 questions, and in Paper I half of each Mathematics and Environmental Studies part is about teaching the subject.',
      'Pick Language I and Language II early and practise reading passages and questions on how children learn language.',
      'In Paper II, choose Mathematics and Science or Social Studies/Social Science to match the subject you plan to teach.',
    ],
    hi: [
      'नेगेटिव मार्किंग नहीं है, इसलिए हर प्रश्न का उत्तर दें।',
      'शिक्षाशास्त्र का हिस्सा बड़ा है: बाल विकास एवं शिक्षाशास्त्र में 30 प्रश्न हैं, और पेपर I में गणित और पर्यावरण अध्ययन का आधा भाग विषय पढ़ाने के तरीक़े पर है।',
      'भाषा I और भाषा II जल्दी चुन लें और गद्यांश पढ़ने और बच्चे भाषा कैसे सीखते हैं, इन प्रश्नों का अभ्यास करें।',
      'पेपर II में वही विकल्प चुनें जो आप पढ़ाना चाहते हैं: गणित एवं विज्ञान, या सामाजिक अध्ययन/सामाजिक विज्ञान।',
    ],
  },
};
