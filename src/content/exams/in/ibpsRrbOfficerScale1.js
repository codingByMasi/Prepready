// Exam pack: IBPS RRB Officer Scale I preliminary exam (CRP RRBs-XV), from the official IBPS notice of 2026.
const notice = 'https://www.ibps.in/wp-content/uploads/CRP-RRBs-XV-notification_Revised.pdf';

export default {
  id: 'ibps-rrb-officer-scale-1',
  country: 'in',
  group: 'banking',
  name: { en: 'IBPS RRB Officer Scale I (PO)', hi: 'IBPS RRB ऑफ़िसर स्केल I (PO)' },
  fullName: { en: 'IBPS Regional Rural Banks, Officer Scale I, preliminary exam', hi: 'IBPS क्षेत्रीय ग्रामीण बैंक, अधिकारी स्केल I, प्रारंभिक परीक्षा' },
  minutes: 45,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (one fourth of the mark)', hi: '−0.25 अंक (अंक का एक-चौथाई)' } },
  sections: [
    { subject: 'reasoning', name: { en: 'Reasoning', hi: 'तर्कशक्ति (Reasoning)' }, questions: 40 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude', hi: 'संख्यात्मक अभियोग्यता (Quantitative Aptitude)' }, questions: 40 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'IBPS, CRP RRBs-XV revised notice (2026), page 19 (preliminary exam, Officer Scale I)', url: notice },
  official: { name: { en: 'Institute of Banking Personnel Selection, ibps.in', hi: 'बैंकिंग कार्मिक चयन संस्थान (IBPS), ibps.in' }, url: 'https://www.ibps.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice read', hi: 'पढ़ी गई विज्ञप्ति' },
      value: { en: 'CRP RRBs-XV (2026), revised notice. Online registration opened on 01.09.2026. Tentative schedule: prelims November/December 2026, main exam December 2026/January 2027, interview January/February 2027, provisional allotment February/March 2027.', hi: 'CRP RRBs-XV (2026), संशोधित विज्ञप्ति। ऑनलाइन पंजीकरण 01.09.2026 को शुरू हुआ। संभावित कार्यक्रम: प्रारंभिक परीक्षा नवंबर/दिसंबर 2026, मुख्य परीक्षा दिसंबर 2026/जनवरी 2027, इंटरव्यू जनवरी/फ़रवरी 2027, अस्थायी आवंटन फ़रवरी/मार्च 2027।' },
      ref: { en: '2026 notice, important dates', hi: '2026 की विज्ञप्ति, महत्वपूर्ण तारीख़ें' },
      url: notice,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की विज्ञप्ति)' },
      value: { en: 'Above 18 and below 30 years on 01.09.2026 (born not earlier than 02.09.1996 and not later than 01.09.2008). Relaxation: SC/ST 5 years, OBC 3, PwBD 10.', hi: '01.09.2026 को 18 वर्ष से अधिक और 30 वर्ष से कम (जन्म 02.09.1996 से पहले नहीं और 01.09.2008 के बाद नहीं)। छूट: SC/ST 5 वर्ष, OBC 3, PwBD 10।' },
      ref: { en: '2026 notice, page 5', hi: '2026 की विज्ञप्ति, पेज 5' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A bachelor\'s degree in any discipline, as on 21.09.2026 (preference for subjects such as agriculture, IT, management, law, economics and accountancy), and proficiency in the local language of the state you apply for. Computer knowledge is desirable.', hi: 'किसी भी विषय में स्नातक डिग्री, 21.09.2026 तक (कृषि, IT, प्रबंधन, क़ानून, अर्थशास्त्र और लेखा जैसे विषयों को वरीयता), और जिस राज्य के लिए आवेदन करते हैं उसकी स्थानीय भाषा में दक्षता। कंप्यूटर का ज्ञान वांछनीय है।' },
      ref: { en: '2026 notice, pages 16 and 17', hi: '2026 की विज्ञप्ति, पेज 16 और 17' },
      url: notice,
    },
    {
      label: { en: 'Preliminary exam', hi: 'प्रारंभिक परीक्षा' },
      value: { en: '80 questions, 80 marks, 45 minutes: Reasoning 40 (25 minutes) and Quantitative Aptitude 40 (20 minutes). You must qualify in both tests.', hi: '80 प्रश्न, 80 अंक, 45 मिनट: रीज़निंग 40 (25 मिनट) और संख्यात्मक अभियोग्यता 40 (20 मिनट)। दोनों भागों में पास होना ज़रूरी है।' },
      ref: { en: '2026 notice, page 19', hi: '2026 की विज्ञप्ति, पेज 19' },
      url: notice,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: '200 questions, 200 marks, 120 minutes: Reasoning 40 (50 marks, 30 minutes), Computer Knowledge 40 (20 marks, 15 minutes), General Awareness 40 (40 marks, 15 minutes), English Language or Hindi Language 40 (40 marks, 30 minutes; you choose one) and Quantitative Aptitude 40 (50 marks, 30 minutes).', hi: '200 प्रश्न, 200 अंक, 120 मिनट: रीज़निंग 40 (50 अंक, 30 मिनट), कंप्यूटर ज्ञान 40 (20 अंक, 15 मिनट), सामान्य जागरूकता 40 (40 अंक, 15 मिनट), अंग्रेज़ी भाषा या हिंदी भाषा 40 (40 अंक, 30 मिनट; एक चुनें) और संख्यात्मक अभियोग्यता 40 (50 अंक, 30 मिनट)।' },
      ref: { en: '2026 notice, page 20', hi: '2026 की विज्ञप्ति, पेज 20' },
      url: notice,
    },
    {
      label: { en: 'Negative marking', hi: 'नेगेटिव मार्किंग' },
      value: { en: 'One fourth (0.25) of the marks of a question is cut for each wrong answer. The notice says this applies to all exams: preliminary, main and single level. A blank question loses nothing.', hi: 'हर गलत उत्तर पर उस प्रश्न के अंकों का एक-चौथाई (0.25) कटता है। विज्ञप्ति के अनुसार यह सभी परीक्षाओं पर लागू है: प्रारंभिक, मुख्य और एकल स्तर। खाली छोड़े प्रश्न पर कोई अंक नहीं कटता।' },
      ref: { en: '2026 notice, page 23, section E', hi: '2026 की विज्ञप्ति, पेज 23, खंड E' },
      url: notice,
    },
    {
      label: { en: 'Interview and final list', hi: 'इंटरव्यू और अंतिम सूची' },
      value: { en: 'Main exam marks decide who is called to an interview of 100 marks (minimum 40%, or 35% for SC/ST/OBC/PwBD). The final list weighs main exam and interview 80:20; prelims marks are not added.', hi: 'मुख्य परीक्षा के अंकों से 100 अंक के इंटरव्यू के लिए बुलावा तय होता है (कम से कम 40%, SC/ST/OBC/PwBD के लिए 35%)। अंतिम सूची में मुख्य परीक्षा और इंटरव्यू का भार 80:20 है; प्रारंभिक के अंक नहीं जुड़ते।' },
      ref: { en: '2026 notice, pages 23 and 24, sections G and the interview', hi: '2026 की विज्ञप्ति, पेज 23 और 24, खंड G और इंटरव्यू' },
      url: notice,
    },
    {
      label: { en: 'Application fee', hi: 'आवेदन शुल्क' },
      value: { en: 'Rs. 175 for SC/ST/PwBD, Rs. 850 for all others.', hi: 'SC/ST/PwBD के लिए ₹175, बाक़ी सभी के लिए ₹850।' },
      ref: { en: '2026 notice, page 19', hi: '2026 की विज्ञप्ति, पेज 19' },
      url: notice,
    },
  ],
  intro: {
    en: [
      'IBPS RRB Officer Scale I (often called RRB PO) is the exam for Officer Scale I posts in Regional Rural Banks, run by IBPS. The preliminary exam has 80 questions for 80 marks in 45 minutes: Reasoning 40 and Quantitative Aptitude 40.',
      'A wrong answer costs one fourth of the mark. The main exam adds Computer Knowledge, General Awareness and a language paper in English or Hindi, and is followed by an interview of 100 marks.',
    ],
    hi: [
      'IBPS RRB ऑफ़िसर स्केल I (जिसे अक्सर RRB PO कहते हैं) क्षेत्रीय ग्रामीण बैंकों में अधिकारी स्केल I पदों की परीक्षा है, जिसे IBPS कराता है। प्रारंभिक परीक्षा में 45 मिनट में 80 अंक के 80 प्रश्न होते हैं: रीज़निंग 40 और संख्यात्मक अभियोग्यता 40।',
      'गलत उत्तर पर अंक का एक-चौथाई कटता है। मुख्य परीक्षा में कंप्यूटर ज्ञान, सामान्य जागरूकता और अंग्रेज़ी या हिंदी का भाषा पेपर भी है, और उसके बाद 100 अंक का इंटरव्यू होता है।',
    ],
  },
  prepTips: {
    en: [
      'Only reasoning and maths are in the prelims: practise puzzles, seating arrangement and data interpretation sets often.',
      'Speed matters: 80 questions in 45 minutes leaves about 34 seconds a question.',
      'A wrong answer costs a quarter of a mark, so skip a question you cannot narrow down.',
      'Start general awareness and computer basics early for the main exam.',
    ],
    hi: [
      'प्रारंभिक परीक्षा में सिर्फ़ रीज़निंग और गणित हैं: पहेली, बैठने की व्यवस्था और डेटा इंटरप्रिटेशन के सेट अक्सर करें।',
      'रफ़्तार ज़रूरी है: 45 मिनट में 80 प्रश्न, यानी लगभग 34 सेकंड प्रति प्रश्न।',
      'गलत उत्तर पर एक-चौथाई अंक कटता है, इसलिए जिस प्रश्न में विकल्प कम न कर सकें उसे छोड़ दें।',
      'मुख्य परीक्षा के लिए सामान्य जागरूकता और कंप्यूटर की बुनियादी बातें जल्दी शुरू करें।',
    ],
  },
};
