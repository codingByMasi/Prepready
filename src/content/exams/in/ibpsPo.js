// Exam pack: IBPS Probationary Officers / Management Trainees (CRP PO/MT-XVI) preliminary exam, from the official IBPS notice of 2026.
const notice = 'https://www.ibps.in/wp-content/uploads/Detailed-Notification_CRP-PO-XVI_Final_V1_30.06.2026.pdf';

export default {
  id: 'ibps-po',
  country: 'in',
  group: 'banking',
  name: { en: 'IBPS PO', hi: 'IBPS PO' },
  fullName: { en: 'IBPS Probationary Officers / Management Trainees in public sector banks (CRP PO/MT-XVI), preliminary exam', hi: 'IBPS परिवीक्षाधीन अधिकारी / प्रबंधन प्रशिक्षु, सरकारी बैंकों के लिए (CRP PO/MT-XVI), प्रारंभिक परीक्षा' },
  minutes: 60,
  // The tests carry different marks (Quantitative Aptitude 35 questions for 30 marks, Reasoning 35 for 40), so there is no single mark per question.
  marksPerQuestion: null,
  totalMarks: 100,
  // The cut is one fourth of that question's own marks (ofQuestion), so it is smaller in maths than in reasoning.
  negative: { value: 0.25, ofQuestion: true, label: { en: 'one fourth (0.25) of the marks of that question', hi: 'उस प्रश्न के अंकों का एक-चौथाई (0.25)' } },
  // Each test has its own 20 minutes (notice page 12), so the mocks time each section on its own.
  sections: [
    { subject: 'english', name: { en: 'English Language (30 marks, 20 minutes)', hi: 'अंग्रेज़ी भाषा (30 अंक, 20 मिनट)' }, questions: 30, marks: 30, minutes: 20 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude (30 marks, 20 minutes)', hi: 'संख्यात्मक अभियोग्यता (Quantitative Aptitude) (30 अंक, 20 मिनट)' }, questions: 35, marks: 30, minutes: 20 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability (40 marks, 20 minutes)', hi: 'तर्कशक्ति (Reasoning Ability) (40 अंक, 20 मिनट)' }, questions: 35, marks: 40, minutes: 20 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'IBPS, CRP PO/MT-XVI detailed notice (2026), page 12 (preliminary exam)', url: notice },
  official: { name: { en: 'Institute of Banking Personnel Selection, ibps.in', hi: 'बैंकिंग कार्मिक चयन संस्थान (IBPS), ibps.in' }, url: 'https://www.ibps.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice read', hi: 'पढ़ी गई विज्ञप्ति' },
      value: { en: 'CRP PO/MT-XVI (2026), for the vacancies of 2027-28. Online registration 01.07.2026 to 21.07.2026. Tentative schedule: prelims August 2026, mains October 2026, interview November/December 2026, provisional allotment January 2027.', hi: 'CRP PO/MT-XVI (2026), 2027-28 की रिक्तियों के लिए। ऑनलाइन पंजीकरण 01.07.2026 से 21.07.2026। संभावित कार्यक्रम: प्रारंभिक परीक्षा अगस्त 2026, मुख्य परीक्षा अक्टूबर 2026, इंटरव्यू नवंबर/दिसंबर 2026, अस्थायी आवंटन जनवरी 2027।' },
      ref: { en: '2026 notice, important dates (posted on ibps.in on 01.07.2026)', hi: '2026 की विज्ञप्ति, महत्वपूर्ण तारीख़ें (ibps.in पर 01.07.2026 को)' },
      url: notice,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की विज्ञप्ति)' },
      value: { en: '20 to 30 years on 01.07.2026 (born not earlier than 02.07.1996 and not later than 01.07.2006). Relaxation: SC/ST 5 years, OBC (non-creamy layer) 3, PwBD 10, ex-servicemen 5.', hi: '01.07.2026 को 20 से 30 वर्ष (जन्म 02.07.1996 से पहले नहीं और 01.07.2006 के बाद नहीं)। छूट: SC/ST 5 वर्ष, OBC (नॉन-क्रीमी लेयर) 3, PwBD 10, पूर्व सैनिक 5।' },
      ref: { en: '2026 notice, page 3', hi: '2026 की विज्ञप्ति, पेज 3' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A degree (graduation) in any discipline from a recognised university, as on 21.07.2026. You must be a graduate on the day you register.', hi: 'किसी मान्यता प्राप्त विश्वविद्यालय से किसी भी विषय में डिग्री (स्नातक), 21.07.2026 तक। पंजीकरण के दिन आपका स्नातक होना ज़रूरी है।' },
      ref: { en: '2026 notice, page 10', hi: '2026 की विज्ञप्ति, पेज 10' },
      url: notice,
    },
    {
      label: { en: 'Preliminary exam', hi: 'प्रारंभिक परीक्षा' },
      value: { en: '100 questions, 100 marks, 60 minutes, each test timed separately: English Language 30 questions for 30 marks, Quantitative Aptitude 35 for 30 marks, Reasoning Ability 35 for 40 marks. You must qualify in each of the three tests.', hi: '100 प्रश्न, 100 अंक, 60 मिनट, हर भाग का समय अलग: अंग्रेज़ी भाषा 30 प्रश्न 30 अंक, संख्यात्मक अभियोग्यता 35 प्रश्न 30 अंक, तर्कशक्ति 35 प्रश्न 40 अंक। तीनों भागों में अलग-अलग पास होना ज़रूरी है।' },
      ref: { en: '2026 notice, page 12', hi: '2026 की विज्ञप्ति, पेज 12' },
      url: notice,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: 'Objective, 170 questions, 200 marks, 160 minutes: Reasoning and Computer Aptitude 40 questions (60 marks, 45 minutes), General/Economy/Banking Awareness 50 (60 marks, 35 minutes), English Language 40 (20 marks, 35 minutes), Data Analysis and Interpretation 40 (60 marks, 45 minutes). Then a descriptive English paper (essay and comprehension, 2 questions, 25 marks, 30 minutes). The whole main exam takes 3 hours 10 minutes.', hi: 'वस्तुनिष्ठ, 170 प्रश्न, 200 अंक, 160 मिनट: तर्कशक्ति और कंप्यूटर अभियोग्यता 40 प्रश्न (60 अंक, 45 मिनट), सामान्य/अर्थव्यवस्था/बैंकिंग जागरूकता 50 (60 अंक, 35 मिनट), अंग्रेज़ी भाषा 40 (20 अंक, 35 मिनट), डेटा विश्लेषण और व्याख्या 40 (60 अंक, 45 मिनट)। फिर अंग्रेज़ी का वर्णनात्मक पेपर (निबंध और बोधगम्यता, 2 प्रश्न, 25 अंक, 30 मिनट)। पूरी मुख्य परीक्षा 3 घंटे 10 मिनट की है।' },
      ref: { en: '2026 notice, pages 12 and 13', hi: '2026 की विज्ञप्ति, पेज 12 और 13' },
      url: notice,
    },
    {
      label: { en: 'Negative marking', hi: 'नेगेटिव मार्किंग' },
      value: { en: 'In both prelims and mains, one fourth (0.25) of the marks of a question is cut for each wrong answer. A blank question loses nothing.', hi: 'प्रारंभिक और मुख्य दोनों परीक्षाओं में हर गलत उत्तर पर उस प्रश्न के अंकों का एक-चौथाई (0.25) कटता है। खाली छोड़े प्रश्न पर कोई अंक नहीं कटता।' },
      ref: { en: '2026 notice, page 14, section E', hi: '2026 की विज्ञप्ति, पेज 14, खंड E' },
      url: notice,
    },
    {
      label: { en: 'Interview and final list', hi: 'इंटरव्यू और अंतिम सूची' },
      value: { en: 'Interview of 100 marks (minimum 40%, or 35% for SC/ST/OBC/PwBD). Only main exam marks count, not prelims; the final list weighs main exam and interview 80:20.', hi: '100 अंक का इंटरव्यू (कम से कम 40%, SC/ST/OBC/PwBD के लिए 35%)। केवल मुख्य परीक्षा के अंक गिने जाते हैं, प्रारंभिक के नहीं; अंतिम सूची में मुख्य परीक्षा और इंटरव्यू का भार 80:20 है।' },
      ref: { en: '2026 notice, pages 14 and 15, sections E and J', hi: '2026 की विज्ञप्ति, पेज 14 और 15, खंड E और J' },
      url: notice,
    },
    {
      label: { en: 'Application fee', hi: 'आवेदन शुल्क' },
      value: { en: 'Rs. 175 for SC/ST/PwBD, Rs. 850 for all others.', hi: 'SC/ST/PwBD के लिए ₹175, बाक़ी सभी के लिए ₹850।' },
      ref: { en: '2026 notice, page 12', hi: '2026 की विज्ञप्ति, पेज 12' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'The number of vacancies and the pay scale: not recorded from the notice for this guide.',
    ],
    hi: [
      'रिक्तियों की संख्या और वेतनमान: इस गाइड के लिए विज्ञप्ति से दर्ज नहीं किए गए।',
    ],
  },
  intro: {
    en: [
      'IBPS PO is the common exam for Probationary Officers and Management Trainees in public sector banks, run by IBPS. The 2026 round is CRP PO/MT-XVI, for the vacancies of 2027-28.',
      'The preliminary exam has 100 questions for 100 marks in 60 minutes: English Language 30 (30 marks), Quantitative Aptitude 35 (30 marks) and Reasoning Ability 35 (40 marks). A wrong answer costs one fourth of that question\'s marks. Then come the main exam, a descriptive paper and an interview.',
    ],
    hi: [
      'IBPS PO सरकारी बैंकों में परिवीक्षाधीन अधिकारी और प्रबंधन प्रशिक्षु की साझा परीक्षा है, जिसे IBPS कराता है। 2026 की भर्ती CRP PO/MT-XVI है, जो 2027-28 की रिक्तियों के लिए है।',
      'प्रारंभिक परीक्षा में 60 मिनट में 100 अंक के 100 प्रश्न होते हैं: अंग्रेज़ी भाषा 30 (30 अंक), संख्यात्मक अभियोग्यता 35 (30 अंक) और तर्कशक्ति 35 (40 अंक)। गलत उत्तर पर उस प्रश्न के अंकों का एक-चौथाई कटता है। इसके बाद मुख्य परीक्षा, वर्णनात्मक पेपर और इंटरव्यू होते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Each test has its own 20 minutes and its own cut-off: practise every section with its own timer and do not leave any one weak.',
      'In the prelims a reasoning question is worth more than a maths question, so do not lose time stuck on one hard calculation.',
      'For the main exam, read banking, economy and financial news every day, and practise data interpretation sets.',
      'Write an essay and a comprehension answer in English each week for the descriptive paper.',
    ],
    hi: [
      'हर भाग के अपने 20 मिनट और अपना कट-ऑफ़ है: हर भाग का अभ्यास अलग टाइमर से करें और कोई भाग कमज़ोर न छोड़ें।',
      'प्रारंभिक परीक्षा में रीज़निंग का प्रश्न गणित के प्रश्न से ज़्यादा अंक का है, इसलिए किसी एक कठिन सवाल पर अटककर समय न गँवाएँ।',
      'मुख्य परीक्षा के लिए रोज़ बैंकिंग, अर्थव्यवस्था और वित्त की ख़बरें पढ़ें, और डेटा इंटरप्रिटेशन के सेट करें।',
      'वर्णनात्मक पेपर के लिए हर हफ़्ते अंग्रेज़ी में एक निबंध और एक बोधगम्यता का उत्तर लिखें।',
    ],
  },
};
