// Exam pack: DSSSB One Tier (General) exam, as used for Multi-Tasking Staff in Advt. 07/2025.
const advt = 'https://dsssb.delhi.gov.in/sites/default/files/DSSSB/circulars-orders/final_advt_no_07_2025_mts.pdf';
const advt012025 = 'https://dsssb.delhi.gov.in/sites/default/files/DSSSB/circulars-orders/final_advt_no_012025_1.pdf';

export default {
  id: 'dsssb-mts',
  country: 'in',
  group: 'state',
  state: 'delhi',
  name: { en: 'DSSSB MTS', hi: 'DSSSB MTS' },
  fullName: { en: 'DSSSB Multi-Tasking Staff, One Tier (General) computer based exam', hi: 'DSSSB मल्टी-टास्किंग स्टाफ़, वन टियर (जनरल) कंप्यूटर आधारित परीक्षा' },
  minutes: 120,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  // The notice gives 40 marks a subject and 1 mark a question, so 40 questions each, but no count per subject in words.
  // Kept as a guide (no mocks) until the marking file and mock tests take this exam; the site also lacks enough English and Hindi questions for three full mocks.
  patternConfirmed: false,
  sections: [
    { subject: 'awareness', name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 40 },
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 40 },
    { subject: 'maths', name: { en: 'Arithmetical and Numerical Ability', hi: 'अंकगणितीय और संख्यात्मक योग्यता' }, questions: 40 },
    { subject: 'hindi', name: { en: 'Test of Hindi Language and Comprehension', hi: 'हिंदी भाषा और बोध परीक्षा' }, questions: 40 },
    { subject: 'english', name: { en: 'Test of English Language and Comprehension', hi: 'अंग्रेज़ी भाषा और बोध परीक्षा' }, questions: 40 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'DSSSB Advt. No. 07/2025 (Multi-Tasking Staff), para 4', url: advt },
  official: { name: { en: 'Delhi Subordinate Services Selection Board, dsssb.delhi.gov.in', hi: 'दिल्ली अधीनस्थ सेवा चयन बोर्ड, dsssb.delhi.gov.in' }, url: 'https://dsssb.delhi.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'The exam (2025 notice)', hi: 'परीक्षा (2025 की विज्ञप्ति)' },
      value: { en: 'One Tier (General), computer based: 200 multiple-choice questions of 1 mark each in 2 hours, in five subjects of 40 marks each. 0.25 mark is cut for each wrong answer. Questions are in Hindi and English, except the language papers.', hi: 'वन टियर (जनरल), कंप्यूटर आधारित: 2 घंटे में 1-1 अंक के 200 बहुविकल्पीय प्रश्न, पाँच विषयों में, हर विषय 40 अंक का। हर गलत उत्तर पर 0.25 अंक कटता है। प्रश्न हिंदी और अंग्रेज़ी में होते हैं, भाषा वाले प्रश्नपत्रों को छोड़कर।' },
      ref: { en: 'DSSSB Advt. 07/2025, para 4', hi: 'DSSSB विज्ञापन 07/2025, पैरा 4' },
      url: advt,
    },
    {
      label: { en: 'Posts (2025 notice)', hi: 'पद (2025 की विज्ञप्ति)' },
      value: { en: '714 Multi-Tasking Staff posts in 12 Delhi government departments (tentative; they may go up or down).', hi: 'दिल्ली सरकार के 12 विभागों में मल्टी-टास्किंग स्टाफ़ के 714 पद (अस्थायी; घट-बढ़ सकते हैं)।' },
      ref: { en: 'DSSSB Advt. 07/2025 (11.12.2025), vacancy table and para 10(i)', hi: 'DSSSB विज्ञापन 07/2025 (11.12.2025), रिक्ति तालिका और पैरा 10(i)' },
      url: advt,
    },
    {
      label: { en: 'Age and education (2025 notice)', hi: 'आयु और शिक्षा (2025 की विज्ञप्ति)' },
      value: { en: '18 to 27 years on 15.01.2026 (the closing date), with relaxation such as 5 years for SC/ST and 3 years for OBC. Matriculation or equivalent.', hi: '15.01.2026 (अंतिम तिथि) को 18 से 27 वर्ष, छूट के साथ, जैसे SC/ST को 5 वर्ष और OBC को 3 वर्ष। मैट्रिक या समकक्ष।' },
      ref: { en: 'DSSSB Advt. 07/2025, paras 1(iii) and 8, and the post details', hi: 'DSSSB विज्ञापन 07/2025, पैरा 1(iii) और 8, और पद विवरण' },
      url: advt,
    },
    {
      label: { en: 'Pass marks', hi: 'पास अंक' },
      value: { en: 'General/EWS 40%, OBC (Delhi) 35%, SC/ST/PwBD 30%. Selection is on the score of this one exam. If two scores are equal, the older candidate ranks higher.', hi: 'सामान्य/EWS 40%, OBC (दिल्ली) 35%, SC/ST/PwBD 30%। चयन इसी एक परीक्षा के स्कोर से होता है। अंक बराबर हों तो अधिक उम्र वाला उम्मीदवार ऊपर आता है।' },
      ref: { en: 'DSSSB Advt. 07/2025, para 6', hi: 'DSSSB विज्ञापन 07/2025, पैरा 6' },
      url: advt,
    },
    {
      label: { en: 'Same scheme for other posts', hi: 'दूसरे पदों के लिए भी यही योजना' },
      value: { en: 'DSSSB uses this One Tier (General) scheme for other posts too; for example Warder (Delhi Prisons) in Advt. 01/2025, which also has a physical endurance test.', hi: 'DSSSB यही वन टियर (जनरल) योजना दूसरे पदों के लिए भी इस्तेमाल करता है; जैसे विज्ञापन 01/2025 में वार्डर (दिल्ली जेल), जिसमें शारीरिक सहनशक्ति परीक्षा भी है।' },
      ref: { en: 'DSSSB Advt. 01/2025, para 4, scheme A', hi: 'DSSSB विज्ञापन 01/2025, पैरा 4, योजना A' },
      url: advt012025,
    },
  ],
  pay: [
    {
      label: { en: 'Multi-Tasking Staff', hi: 'मल्टी-टास्किंग स्टाफ़' },
      value: { en: 'Pay Level 1 (Rs. 18,000 to 56,900), Group C', hi: 'पे लेवल 1 (Rs. 18,000 से 56,900), ग्रुप C' },
      ref: { en: 'DSSSB Advt. 07/2025, post details', hi: 'DSSSB विज्ञापन 07/2025, पद विवरण' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'The number of questions in each subject is not written as a count. The notice gives 40 marks for each subject and 1 mark for each question, which works out to 40 questions each.',
      'The date of the next exam: check the DSSSB site for the admit card and exam notices.',
    ],
    hi: [
      'हर विषय में प्रश्नों की संख्या गिनती में नहीं लिखी है। विज्ञप्ति में हर विषय के 40 अंक और हर प्रश्न का 1 अंक दिया है, जिससे हर विषय में 40 प्रश्न बनते हैं।',
      'अगली परीक्षा की तारीख़: एडमिट कार्ड और परीक्षा की सूचनाओं के लिए DSSSB की वेबसाइट देखें।',
    ],
  },
  intro: {
    en: [
      'DSSSB (Delhi Subordinate Services Selection Board) fills Group B and C posts in the Delhi government. Its Multi-Tasking Staff posts, for those who passed class 10, are filled through a single One Tier (General) computer based exam. The 2025 notice (Advt. 07/2025) was for 714 posts.',
      'The exam has 200 questions of 1 mark each in 2 hours: 40 each from General Awareness, Reasoning, Arithmetic, Hindi and English. A wrong answer costs 0.25 mark, and selection is on the score of this one exam.',
    ],
    hi: [
      'DSSSB (दिल्ली अधीनस्थ सेवा चयन बोर्ड) दिल्ली सरकार के ग्रुप B और C के पद भरता है। 10वीं पास उम्मीदवारों के लिए इसके मल्टी-टास्किंग स्टाफ़ पद एक ही वन टियर (जनरल) कंप्यूटर आधारित परीक्षा से भरे जाते हैं। 2025 की विज्ञप्ति (विज्ञापन 07/2025) 714 पदों के लिए थी।',
      'परीक्षा में 2 घंटे में 1-1 अंक के 200 प्रश्न होते हैं: सामान्य जागरूकता, रीज़निंग, अंकगणित, हिंदी और अंग्रेज़ी से 40-40। हर गलत उत्तर पर 0.25 अंक कटता है, और चयन इसी एक परीक्षा के स्कोर से होता है।',
    ],
  },
  prepTips: {
    en: [
      'You have 36 seconds a question on average (200 in 120 minutes), so practise with a timer.',
      'Hindi and English are 80 of the 200 marks: practise both languages every day, not just one.',
      'A wrong answer costs a quarter of a mark, so guess only when you can rule out at least one option.',
    ],
    hi: [
      'औसतन हर प्रश्न के लिए 36 सेकंड मिलते हैं (120 मिनट में 200), इसलिए टाइमर लगाकर अभ्यास करें।',
      '200 में से 80 अंक हिंदी और अंग्रेज़ी के हैं: सिर्फ़ एक नहीं, दोनों भाषाओं का रोज़ अभ्यास करें।',
      'गलत उत्तर पर एक-चौथाई अंक कटता है, इसलिए अंदाज़ा तभी लगाएँ जब कम से कम एक विकल्प हटा सकें।',
    ],
  },
};
