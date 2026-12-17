// Exam pack: West Bengal Police Constable written exam, from the WBPRB 2024 recruitment notice.
const notice2024 = 'https://prb.wb.gov.in/uploads/recruitment/170973908876971.pdf';
const page2024 = 'https://prb.wb.gov.in/recruitments/12bf94a84e003c37';

export default {
  id: 'wb-police-constable',
  country: 'in',
  group: 'state',
  state: 'west-bengal',
  name: { en: 'WB Police Constable', hi: 'WB पुलिस कांस्टेबल' },
  fullName: { en: 'West Bengal Police Constable, written examination by WBPRB', hi: 'पश्चिम बंगाल पुलिस कांस्टेबल, WBPRB की लिखित परीक्षा' },
  // The notice gives marks per subject (25, 10, 25, 25) and 85 questions for 85 marks, not a question count per subject in words.
  // Kept as a guide (no mocks) until the marking file and mock tests take this exam.
  patternConfirmed: false,
  minutes: 60,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  sections: [
    { subject: 'awareness', name: { en: 'General Awareness and General Knowledge', hi: 'सामान्य जागरूकता और सामान्य ज्ञान' }, questions: 25 },
    { subject: 'english', name: { en: 'English', hi: 'अंग्रेज़ी' }, questions: 10 },
    { subject: 'maths', name: { en: 'Elementary Mathematics (Madhyamik standard)', hi: 'प्रारंभिक गणित (माध्यमिक स्तर)' }, questions: 25 },
    { subject: 'reasoning', name: { en: 'Reasoning and Logical Analysis', hi: 'रीज़निंग और तार्किक विश्लेषण' }, questions: 25 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'WBPRB, Information to Applicants, Constables in West Bengal Police 2024, section 5(A)', url: notice2024 },
  official: { name: { en: 'West Bengal Police Recruitment Board, prb.wb.gov.in', hi: 'पश्चिम बंगाल पुलिस भर्ती बोर्ड, prb.wb.gov.in' }, url: 'https://prb.wb.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam (2024 notice)', hi: 'लिखित परीक्षा (2024 की विज्ञप्ति)' },
      value: { en: '85 multiple-choice questions, 85 marks, 1 hour, on an OMR sheet. A wrong answer costs a quarter of the question\'s marks. The question paper is set in Bengali and Nepali.', hi: '85 बहुविकल्पीय प्रश्न, 85 अंक, 1 घंटा, OMR शीट पर। गलत उत्तर पर प्रश्न के अंकों का एक-चौथाई कटता है। प्रश्नपत्र बांग्ला और नेपाली में होता है।' },
      ref: { en: '2024 notice, section 5(A)', hi: '2024 की विज्ञप्ति, खंड 5(A)' },
      url: notice2024,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'Written exam, then the Physical Measurement Test and Physical Efficiency Test (both qualifying), then an interview of 15 marks. The merit list adds the written and interview marks.', hi: 'लिखित परीक्षा, फिर शारीरिक माप परीक्षा और शारीरिक दक्षता परीक्षा (दोनों सिर्फ़ पास होने के लिए), फिर 15 अंकों का इंटरव्यू। मेरिट सूची में लिखित और इंटरव्यू के अंक जुड़ते हैं।' },
      ref: { en: '2024 notice, sections 5 and 6', hi: '2024 की विज्ञप्ति, खंड 5 और 6' },
      url: notice2024,
    },
    {
      label: { en: 'Posts (2024 notice)', hi: 'पद (2024 की विज्ञप्ति)' },
      value: { en: '11,749 provisional vacancies: 8,212 male and 3,537 female constables.', hi: '11,749 अस्थायी रिक्तियाँ: 8,212 पुरुष और 3,537 महिला कांस्टेबल।' },
      ref: { en: '2024 notice, sections 1 and 3', hi: '2024 की विज्ञप्ति, खंड 1 और 3' },
      url: notice2024,
    },
    {
      label: { en: 'Age, education and language (2024 notice)', hi: 'आयु, शिक्षा और भाषा (2024 की विज्ञप्ति)' },
      value: { en: '18 to 30 years on 01.01.2024, with relaxation such as 5 years for SC/ST and 3 years for OBC. Madhyamik pass or equivalent. Must be able to speak, read and write Bengali (with separate rules for the Darjeeling and Kalimpong hill sub-divisions).', hi: '01.01.2024 को 18 से 30 वर्ष, छूट के साथ, जैसे SC/ST को 5 वर्ष और OBC को 3 वर्ष। माध्यमिक पास या समकक्ष। बांग्ला बोलना, पढ़ना और लिखना आना चाहिए (दार्जिलिंग और कालिम्पोंग पहाड़ी उप-मंडलों के लिए अलग नियम)।' },
      ref: { en: '2024 notice, section 4(b), (c) and (d)', hi: '2024 की विज्ञप्ति, खंड 4(b), (c) और (d)' },
      url: notice2024,
    },
    {
      label: { en: 'Height, weight and chest (2024 notice)', hi: 'लंबाई, वज़न और सीना (2024 की विज्ञप्ति)' },
      value: { en: 'Men 167 cm, 57 kg, chest 78 cm (83 cm expanded). Women 160 cm, 49 kg. Lower limits for Gorkha, Garhwali, Rajbanshi and ST candidates: men 160 cm, women 152 cm.', hi: 'पुरुष 167 सेमी, 57 किग्रा, सीना 78 सेमी (फुलाकर 83 सेमी)। महिला 160 सेमी, 49 किग्रा। गोरखा, गढ़वाली, राजबंशी और ST उम्मीदवारों के लिए कम सीमा: पुरुष 160 सेमी, महिला 152 सेमी।' },
      ref: { en: '2024 notice, section 4(e)', hi: '2024 की विज्ञप्ति, खंड 4(e)' },
      url: notice2024,
    },
    {
      label: { en: 'Race (2024 notice)', hi: 'दौड़ (2024 की विज्ञप्ति)' },
      value: { en: 'Men 1600 m in 6 minutes 30 seconds, women 800 m in 4 minutes.', hi: 'पुरुष 1600 मीटर 6 मिनट 30 सेकंड में, महिला 800 मीटर 4 मिनट में।' },
      ref: { en: '2024 notice, section 4(f)', hi: '2024 की विज्ञप्ति, खंड 4(f)' },
      url: notice2024,
    },
    {
      label: { en: 'Where the 2024 recruitment stands', hi: '2024 की भर्ती कहाँ तक पहुँची' },
      value: { en: 'Notice for the written exam on 06.11.2025, written exam result on 29.12.2025 (revised 31.12.2025), and notice for interview on 20.01.2026.', hi: 'लिखित परीक्षा की सूचना 06.11.2025 को, लिखित परीक्षा का परिणाम 29.12.2025 को (संशोधित 31.12.2025), और इंटरव्यू की सूचना 20.01.2026 को।' },
      ref: { en: 'WBPRB recruitment page, Constables in West Bengal Police 2024', hi: 'WBPRB भर्ती पेज, पश्चिम बंगाल पुलिस में कांस्टेबल 2024' },
      url: page2024,
    },
  ],
  pay: [
    {
      label: { en: 'Constable', hi: 'कांस्टेबल' },
      value: { en: 'As per existing rules (the notice gives no figure)', hi: 'मौजूदा नियमों के अनुसार (विज्ञप्ति में राशि नहीं दी गई)' },
      ref: { en: '2024 notice, section 2', hi: '2024 की विज्ञप्ति, खंड 2' },
      url: notice2024,
    },
  ],
  notConfirmed: {
    en: [
      'The number of questions in each subject is not written as a count. The notice gives the marks for each subject and 85 questions for 85 marks, which works out to 1 mark a question and the counts shown above.',
      'Whether a new constable recruitment notice has come after the 2024 one: the newest full notice we could read is from 2024.',
      'Pay: the notice says only "as per existing rules".',
    ],
    hi: [
      'हर विषय में प्रश्नों की संख्या गिनती में नहीं लिखी है। विज्ञप्ति में हर विषय के अंक और 85 अंकों के 85 प्रश्न दिए हैं, जिससे हर प्रश्न 1 अंक का और ऊपर दिखाई गई गिनती बनती है।',
      '2024 के बाद कांस्टेबल भर्ती की नई विज्ञप्ति आई या नहीं: जो सबसे नई पूरी विज्ञप्ति हम पढ़ पाए, वह 2024 की है।',
      'वेतन: विज्ञप्ति में सिर्फ़ "मौजूदा नियमों के अनुसार" लिखा है।',
    ],
  },
  intro: {
    en: [
      'West Bengal Police Constable recruits male and female constables for the West Bengal Police. The West Bengal Police Recruitment Board (WBPRB) runs it. The 2024 notice was for 11,749 provisional vacancies.',
      'The written exam has 85 questions of 1 mark each in 1 hour: 25 on General Awareness and General Knowledge, 10 on English, 25 on Elementary Mathematics and 25 on Reasoning. A wrong answer costs a quarter mark. The paper is in Bengali and Nepali; practising the same topics here in English or Hindi still builds the skills.',
    ],
    hi: [
      'पश्चिम बंगाल पुलिस कांस्टेबल भर्ती से पश्चिम बंगाल पुलिस में पुरुष और महिला कांस्टेबल भर्ती होते हैं। इसे पश्चिम बंगाल पुलिस भर्ती बोर्ड (WBPRB) कराता है। 2024 की विज्ञप्ति 11,749 अस्थायी रिक्तियों के लिए थी।',
      'लिखित परीक्षा में 1 घंटे में 1-1 अंक के 85 प्रश्न होते हैं: सामान्य जागरूकता और सामान्य ज्ञान के 25, अंग्रेज़ी के 10, प्रारंभिक गणित के 25 और रीज़निंग के 25। गलत उत्तर पर एक-चौथाई अंक कटता है। प्रश्नपत्र बांग्ला और नेपाली में होता है; यहाँ वही विषय अंग्रेज़ी या हिंदी में अभ्यास करने से भी कौशल बनता है।',
    ],
  },
  prepTips: {
    en: [
      'You get about 42 seconds a question (85 in 60 minutes), so take timed sets.',
      'Maths is at Madhyamik level: make sure percentage, ratio, average, profit and loss and simple interest are quick and sure.',
      'English is only 10 questions, but they are quick marks: practise vocabulary and error spotting a little every day.',
      'Start running early: 1600 m in 6 minutes 30 seconds for men and 800 m in 4 minutes for women in the 2024 notice.',
    ],
    hi: [
      'हर प्रश्न के लिए लगभग 42 सेकंड मिलते हैं (60 मिनट में 85), इसलिए टाइमर लगाकर सेट करें।',
      'गणित माध्यमिक स्तर का है: प्रतिशत, अनुपात, औसत, लाभ-हानि और साधारण ब्याज तेज़ और पक्के कर लें।',
      'अंग्रेज़ी के सिर्फ़ 10 प्रश्न हैं, पर ये जल्दी मिलने वाले अंक हैं: रोज़ थोड़ा शब्दावली और त्रुटि पहचान का अभ्यास करें।',
      'दौड़ की तैयारी जल्दी शुरू करें: 2024 की विज्ञप्ति में पुरुषों के लिए 1600 मीटर 6 मिनट 30 सेकंड में और महिलाओं के लिए 800 मीटर 4 मिनट में।',
    ],
  },
};
