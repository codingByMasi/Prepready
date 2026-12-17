// Exam pack: SSC GD Constable computer based exam, from the SSC GD 2026 notice.
const notice = 'https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_01122025.pdf';
export default {
  id: 'ssc-gd',
  country: 'in',
  group: 'ssc',
  name: { en: 'SSC GD Constable', hi: 'SSC GD कांस्टेबल' },
  fullName: { en: 'SSC GD Constable (CAPF, NIA, SSF, Assam Rifles)', hi: 'SSC GD कांस्टेबल (CAPF, NIA, SSF, असम राइफ़ल्स)' },
  minutes: 60,
  marksPerQuestion: 2,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  sections: [
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 20 },
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Knowledge and General Awareness', hi: 'सामान्य ज्ञान और सामान्य जागरूकता' }, questions: 20 },
    { subject: 'maths', name: { en: 'Elementary Mathematics', hi: 'प्रारंभिक गणित' }, questions: 20 },
    {
      subject: 'language', name: { en: 'English or Hindi', hi: 'अंग्रेज़ी या हिंदी' }, questions: 20,
      // The candidate answers this part in one language of their choice.
      choices: [
        { key: 'english', bank: ['english'], name: { en: 'English language', hi: 'अंग्रेज़ी भाषा' } },
        { key: 'hindi', bank: ['hindi'], name: { en: 'Hindi language', hi: 'हिंदी भाषा' } },
      ],
    },
  ],
  source: { name: 'SSC, Constable (GD) in CAPFs and SSF and Rifleman (GD) in Assam Rifles Examination, 2026 notice of 01.12.2025, para 12.1', url: notice },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Computer based exam (2026 notice)', hi: 'कंप्यूटर आधारित परीक्षा (2026 की अधिसूचना)' },
      value: { en: '80 questions in four parts of 20 each, 2 marks a question, 160 marks, 60 minutes. 0.25 mark is cut for each wrong answer.', hi: '20-20 प्रश्नों के चार भागों में 80 प्रश्न, हर प्रश्न 2 अंक का, कुल 160 अंक, 60 मिनट। हर गलत उत्तर पर 0.25 अंक कटता है।' },
      ref: { en: '2026 notice, para 12.1', hi: '2026 की अधिसूचना, पैरा 12.1' },
      url: notice,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की अधिसूचना)' },
      value: { en: '18 to 23 years on 01-01-2026 (born not before 02-01-2003 and not later than 01-01-2008).', hi: '01-01-2026 को 18 से 23 वर्ष (जन्म 02-01-2003 से पहले नहीं और 01-01-2008 के बाद नहीं)।' },
      ref: { en: '2026 notice, para 5', hi: '2026 की अधिसूचना, पैरा 5' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'Matriculation or 10th class passed from a recognized board on or before 01-01-2026.', hi: 'किसी मान्यता प्राप्त बोर्ड से मैट्रिक या 10वीं पास, 01-01-2026 तक।' },
      ref: { en: '2026 notice, para 7.1', hi: '2026 की अधिसूचना, पैरा 7.1' },
      url: notice,
    },
    {
      label: { en: 'Race (PET)', hi: 'दौड़ (PET)' },
      value: { en: 'Men: 5 km in 24 minutes. Women: 1.6 km in 8½ minutes. In the Ladakh region: men 1.6 km in 7 minutes, women 800 metres in 5 minutes.', hi: 'पुरुष: 5 किमी 24 मिनट में। महिला: 1.6 किमी 8½ मिनट में। लद्दाख क्षेत्र में: पुरुष 1.6 किमी 7 मिनट में, महिला 800 मीटर 5 मिनट में।' },
      ref: { en: '2026 notice, para 12.4', hi: '2026 की अधिसूचना, पैरा 12.4' },
      url: notice,
    },
    {
      label: { en: 'Vacancies and dates (2026 exam)', hi: 'रिक्तियाँ और तारीख़ें (2026 की परीक्षा)' },
      value: { en: '25,487 vacancies in total. Applications were open from 01.12.2025 to 31.12.2025, and the computer based exam was planned for February to April 2026.', hi: 'कुल 25,487 रिक्तियाँ। आवेदन 01.12.2025 से 31.12.2025 तक खुले थे, और कंप्यूटर आधारित परीक्षा फ़रवरी से अप्रैल 2026 में तय थी।' },
      ref: { en: '2026 notice, para 3 (grand total) and cover page', hi: '2026 की अधिसूचना, पैरा 3 (कुल योग) और पहला पेज' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'All posts', hi: 'सभी पद' },
      value: { en: 'Pay Level-3 (Rs 21,700 to Rs 69,100)', hi: 'वेतन स्तर-3 (₹21,700 से ₹69,100)' },
      ref: { en: '2026 notice, para 2', hi: '2026 की अधिसूचना, पैरा 2' },
      url: notice,
    },
  ],
  intro: {
    en: [
      'SSC GD Constable recruits constables for the central armed police forces and other forces. The computer based exam has 80 questions worth 2 marks each, 160 marks in total, in 60 minutes. A wrong answer costs 0.25 marks.',
      'The maths is at class 10 level and the reasoning is short and quick, so speed matters more than difficulty: 45 seconds a question on average.',
    ],
    hi: [
      'SSC GD कांस्टेबल परीक्षा से केंद्रीय सशस्त्र पुलिस बलों और दूसरे बलों में कांस्टेबल भर्ती होते हैं। कंप्यूटर आधारित परीक्षा में 60 मिनट में 80 प्रश्न होते हैं, हर प्रश्न 2 अंक का, कुल 160 अंक। हर गलत उत्तर पर 0.25 अंक कटता है।',
      'गणित कक्षा 10 के स्तर का होता है और रीज़निंग छोटी और जल्दी वाली, इसलिए कठिनाई से ज़्यादा रफ़्तार मायने रखती है: औसतन 45 सेकंड प्रति प्रश्न।',
    ],
  },
  prepTips: {
    en: [
      'Practise sets with a timer and aim for 40 to 45 seconds a question.',
      'Negative marking is light (0.25 of a 2-mark question), so attempt a question if you can rule out even one option.',
      'Choose English or Hindi for section D early and practise grammar and vocabulary daily.',
    ],
    hi: [
      'सेट टाइमर लगाकर हल करें और हर प्रश्न 40 से 45 सेकंड में करने का लक्ष्य रखें।',
      'नेगेटिव मार्किंग हल्की है (2 अंक के प्रश्न पर 0.25), इसलिए अगर एक भी विकल्प हटा सकें तो प्रश्न ज़रूर करें।',
      'भाग D के लिए अंग्रेज़ी या हिंदी जल्दी चुन लें और रोज़ व्याकरण और शब्दावली का अभ्यास करें।',
    ],
  },
};
