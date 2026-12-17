// Exam pack: Haryana Police Constable (GD male, GD female, GRP), from HSSC Advt. 01/2026 and the CET it builds on.
const advt = 'https://www.hssc.gov.in/file/ac1f23cd-99c4-13a6-819b-75db7d59001d/advertisements';
const cet2025 = 'https://hssc.gov.in/cet_c/CET-012025.pdf';

export default {
  id: 'haryana-police-constable',
  country: 'in',
  group: 'state',
  state: 'haryana',
  name: { en: 'Haryana Police Constable', hi: 'हरियाणा पुलिस कांस्टेबल' },
  fullName: { en: 'Haryana Police Constable (General Duty and GRP), by HSSC: first stage is the CET Group C score', hi: 'हरियाणा पुलिस कांस्टेबल (जनरल ड्यूटी और GRP), HSSC द्वारा: पहला चरण CET ग्रुप C स्कोर है' },
  // The first objective stage is the Haryana CET (Group C); its per-subject counts are not in the notice. The Knowledge Test has no question count or time in the notice.
  patternConfirmed: false,
  minutes: 105,
  marksPerQuestion: 1,
  totalQuestions: 100,
  totalMarks: 100,
  negative: { value: null, label: { en: 'CET: no mark cut for a wrong answer; 1 mark cut for each question left unattempted', hi: 'CET: गलत उत्तर पर अंक नहीं कटता; छोड़े गए हर प्रश्न पर 1 अंक कटता है' } },
  sections: [
    { subject: 'awareness', name: { en: 'CET: General Awareness', hi: 'CET: सामान्य जागरूकता' }, questions: null },
    { subject: 'reasoning', name: { en: 'CET: Reasoning', hi: 'CET: रीज़निंग' }, questions: null },
    { subject: 'maths', name: { en: 'CET: Quantitative Ability', hi: 'CET: मात्रात्मक योग्यता' }, questions: null },
    { subject: 'english', name: { en: 'CET: English Language', hi: 'CET: अंग्रेज़ी भाषा' }, questions: null },
    { subject: 'hindi', name: { en: 'CET: Hindi Language', hi: 'CET: हिंदी भाषा' }, questions: null },
    { subject: 'awareness', name: { en: 'CET: Computer Knowledge', hi: 'CET: कंप्यूटर ज्ञान' }, questions: null },
    { subject: 'awareness', name: { en: 'CET: General Knowledge of Haryana', hi: 'CET: हरियाणा का सामान्य ज्ञान' }, questions: null },
  ],
  setsFrom: ['haryana-cet-group-c', 'ssc-gd', 'rrb-ntpc'],
  source: { name: 'HSSC Advt. No. 01/2026 (Constables), Chapter 5; CET pattern from HSSC CET Advt. No. 01/2025, Chapter 3', url: advt },
  official: { name: { en: 'Haryana Staff Selection Commission, hssc.gov.in', hi: 'हरियाणा कर्मचारी चयन आयोग, hssc.gov.in' }, url: 'https://hssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Posts (2026 notice)', hi: 'पद (2026 की विज्ञप्ति)' },
      value: { en: '5,500 posts: 4,500 male constables (General Duty), 600 female constables (General Duty) and 400 male constables (Government Railway Police). Only candidates who qualified the Haryana CET Group C could apply.', hi: '5,500 पद: 4,500 पुरुष कांस्टेबल (जनरल ड्यूटी), 600 महिला कांस्टेबल (जनरल ड्यूटी) और 400 पुरुष कांस्टेबल (राजकीय रेलवे पुलिस)। सिर्फ़ हरियाणा CET ग्रुप C पास उम्मीदवार आवेदन कर सकते थे।' },
      ref: { en: 'HSSC Advt. 01/2026 (01.01.2026), Chapter 2', hi: 'HSSC विज्ञापन 01/2026 (01.01.2026), अध्याय 2' },
      url: advt,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'Shortlisting on CET merit, then a Physical Measurement Test and a Physical Screening Test (both qualifying), then a Knowledge Test (97% weightage) for up to 10 times the posts. Up to 3 marks for an NCC certificate are added.', hi: 'CET मेरिट से छँटाई, फिर शारीरिक माप परीक्षा और शारीरिक स्क्रीनिंग परीक्षा (दोनों सिर्फ़ पास होने के लिए), फिर पदों के 10 गुना तक उम्मीदवारों की ज्ञान परीक्षा (97% वेटेज)। NCC प्रमाणपत्र के अधिकतम 3 अंक जुड़ते हैं।' },
      ref: { en: 'HSSC Advt. 01/2026, Chapter 5', hi: 'HSSC विज्ञापन 01/2026, अध्याय 5' },
      url: advt,
    },
    {
      label: { en: 'Knowledge Test', hi: 'ज्ञान परीक्षा' },
      value: { en: '97 marks, objective, offline OMR, in Hindi and English. No mark cut for a wrong answer, but 0.97 mark cut for each question left without filling the fifth circle. At least 10% of questions on basic computer knowledge and at least 20% on Haryana. Pass mark 50% (General) and 40% (reserved).', hi: '97 अंक, वस्तुनिष्ठ, ऑफ़लाइन OMR, हिंदी और अंग्रेज़ी में। गलत उत्तर पर अंक नहीं कटता, पर पाँचवाँ गोला भरे बिना छोड़े गए हर प्रश्न पर 0.97 अंक कटता है। कम से कम 10% प्रश्न कंप्यूटर की मूल बातों पर और कम से कम 20% हरियाणा पर। पास अंक 50% (सामान्य) और 40% (आरक्षित)।' },
      ref: { en: 'HSSC Advt. 01/2026, Chapter 5', hi: 'HSSC विज्ञापन 01/2026, अध्याय 5' },
      url: advt,
    },
    {
      label: { en: 'Age and education (2026 notice)', hi: 'आयु और शिक्षा (2026 की विज्ञप्ति)' },
      value: { en: '18 to 25 years on 01.01.2026, with 5 years more for SC, BC and EWS (reservation benefits are for Haryana residents only). 10+2 pass, and Hindi or Sanskrit up to Matric or higher.', hi: '01.01.2026 को 18 से 25 वर्ष, SC, BC और EWS के लिए 5 वर्ष अधिक (आरक्षण का लाभ सिर्फ़ हरियाणा के निवासियों को)। 10+2 पास, और मैट्रिक या उससे ऊपर तक हिंदी या संस्कृत।' },
      ref: { en: 'HSSC Advt. 01/2026, Chapters 2.1, 4 and 6; Appendix A', hi: 'HSSC विज्ञापन 01/2026, अध्याय 2.1, 4 और 6; परिशिष्ट A' },
      url: advt,
    },
    {
      label: { en: 'Height and chest (2026 notice)', hi: 'लंबाई और सीना (2026 की विज्ञप्ति)' },
      value: { en: 'Men 170 cm (168 cm for eligible reserved categories), chest 83 cm (81 cm) unexpanded with at least 4 cm expansion. Women 158 cm (156 cm for eligible reserved categories).', hi: 'पुरुष 170 सेमी (पात्र आरक्षित वर्गों के लिए 168 सेमी), सीना बिना फुलाए 83 सेमी (81 सेमी) और कम से कम 4 सेमी फुलाव। महिला 158 सेमी (पात्र आरक्षित वर्गों के लिए 156 सेमी)।' },
      ref: { en: 'HSSC Advt. 01/2026, Chapter 5, Physical Measurement Test', hi: 'HSSC विज्ञापन 01/2026, अध्याय 5, शारीरिक माप परीक्षा' },
      url: advt,
    },
    {
      label: { en: 'Race (2026 notice)', hi: 'दौड़ (2026 की विज्ञप्ति)' },
      value: { en: 'Men 2.5 km in 12 minutes, women 1 km in 6 minutes, ex-servicemen 1 km in 5 minutes.', hi: 'पुरुष 2.5 किमी 12 मिनट में, महिला 1 किमी 6 मिनट में, पूर्व सैनिक 1 किमी 5 मिनट में।' },
      ref: { en: 'HSSC Advt. 01/2026, Chapter 5, Physical Screening Test', hi: 'HSSC विज्ञापन 01/2026, अध्याय 5, शारीरिक स्क्रीनिंग परीक्षा' },
      url: advt,
    },
    {
      label: { en: 'First stage: the CET', hi: 'पहला चरण: CET' },
      value: { en: 'Haryana CET Group C (2025 notice): 100 questions, 100 marks, 1 hour 45 minutes. This is the pattern shown above.', hi: 'हरियाणा CET ग्रुप C (2025 की विज्ञप्ति): 100 प्रश्न, 100 अंक, 1 घंटा 45 मिनट। ऊपर यही पैटर्न दिखाया गया है।' },
      ref: { en: 'HSSC CET Advt. 01/2025, Chapter 3.2', hi: 'HSSC CET विज्ञापन 01/2025, अध्याय 3.2' },
      url: cet2025,
    },
  ],
  pay: [
    {
      label: { en: 'Constable', hi: 'कांस्टेबल' },
      value: { en: 'Rs. 21,700, Level 3, Cell 1', hi: 'Rs. 21,700, लेवल 3, सेल 1' },
      ref: { en: 'HSSC Advt. 01/2026, Chapter 3', hi: 'HSSC विज्ञापन 01/2026, अध्याय 3' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions the Knowledge Test has and how long it lasts: the 2026 notice gives only the 97 marks.',
      'How many questions each CET subject has: the CET notice gives only a 75% / 25% weightage.',
    ],
    hi: [
      'ज्ञान परीक्षा में कितने प्रश्न हैं और वह कितनी देर की है: 2026 की विज्ञप्ति में सिर्फ़ 97 अंक दिए हैं।',
      'CET के हर विषय में कितने प्रश्न हैं: CET विज्ञप्ति में सिर्फ़ 75% / 25% वेटेज दिया है।',
    ],
  },
  intro: {
    en: [
      'Haryana Police Constable recruits constables for the Haryana Police and the Government Railway Police. HSSC runs it. The 2026 notice (Advt. 01/2026) was for 5,500 posts and was open only to candidates who had qualified the Haryana CET Group C.',
      'Candidates are shortlisted on their CET score, then pass a height and chest check and a race, and then sit a 97-mark Knowledge Test, which decides the final merit along with NCC marks. At least 20% of the Knowledge Test is on Haryana.',
    ],
    hi: [
      'हरियाणा पुलिस कांस्टेबल भर्ती से हरियाणा पुलिस और राजकीय रेलवे पुलिस में कांस्टेबल भर्ती होते हैं। इसे HSSC कराता है। 2026 की विज्ञप्ति (विज्ञापन 01/2026) 5,500 पदों के लिए थी और सिर्फ़ हरियाणा CET ग्रुप C पास उम्मीदवारों के लिए खुली थी।',
      'उम्मीदवार CET स्कोर से छाँटे जाते हैं, फिर लंबाई और सीने की जाँच और दौड़ पास करते हैं, और फिर 97 अंकों की ज्ञान परीक्षा देते हैं, जो NCC अंकों के साथ अंतिम मेरिट तय करती है। ज्ञान परीक्षा का कम से कम 20% हिस्सा हरियाणा पर होता है।',
    ],
  },
  prepTips: {
    en: [
      'Your CET score decides whether you are called at all, so prepare for the CET first.',
      'Study Haryana well: it is 25% of the CET weight and at least 20% of the Knowledge Test.',
      'Learn computer basics: at least 10% of the Knowledge Test is on basic computer knowledge.',
      'Start running early: men need 2.5 km in 12 minutes and women 1 km in 6 minutes in the 2026 notice.',
    ],
    hi: [
      'आपका CET स्कोर तय करता है कि बुलावा आएगा या नहीं, इसलिए पहले CET की तैयारी करें।',
      'हरियाणा अच्छे से पढ़ें: CET में इसका वेटेज 25% है और ज्ञान परीक्षा में कम से कम 20%।',
      'कंप्यूटर की मूल बातें सीखें: ज्ञान परीक्षा का कम से कम 10% हिस्सा कंप्यूटर की मूल बातों पर है।',
      'दौड़ की तैयारी जल्दी शुरू करें: 2026 की विज्ञप्ति में पुरुषों को 2.5 किमी 12 मिनट में और महिलाओं को 1 किमी 6 मिनट में दौड़ना है।',
    ],
  },
};
