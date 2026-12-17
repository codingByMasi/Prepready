// Exam pack: SSC GD Constable computer based exam.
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
  source: { name: 'SATHEE (IIT Kanpur), SSC GD exam pattern', url: 'https://sathee.iitk.ac.in/sathee-ssc/ssc-exams/ssc-cgd/ssc-details/exam-pattern' },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in', hi: 'कर्मचारी चयन आयोग, ssc.gov.in' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-17',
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
