// Exam pack: IBPS RRB Office Assistant (Multipurpose) preliminary exam; ibps.in could not be read, so the pattern is from SATHEE (IIT Kanpur).
const pattern = 'https://ibps.iitk.ac.in/sathee-bank-exam/bank-exams/ibps-rrb-office-assistants/ibps-details/exam-pattern';

export default {
  id: 'ibps-rrb-office-assistant',
  country: 'in',
  group: 'banking',
  name: { en: 'IBPS RRB Office Assistant', hi: 'IBPS RRB ऑफ़िस असिस्टेंट' },
  fullName: { en: 'IBPS Regional Rural Banks, Office Assistant (Multipurpose), preliminary exam', hi: 'IBPS क्षेत्रीय ग्रामीण बैंक, कार्यालय सहायक (बहुउद्देशीय), प्रारंभिक परीक्षा' },
  minutes: 45,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (one fourth of the mark)', hi: '−0.25 अंक (अंक का एक-चौथाई)' } },
  sections: [
    { subject: 'reasoning', name: { en: 'Reasoning', hi: 'तर्कशक्ति (Reasoning)' }, questions: 40 },
    { subject: 'maths', name: { en: 'Numerical Ability', hi: 'संख्यात्मक योग्यता (Numerical Ability)' }, questions: 40 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SATHEE (IIT Kanpur), IBPS RRB Office Assistants exam pattern, based on the IBPS RRB notice of 2025', url: pattern },
  official: { name: { en: 'Institute of Banking Personnel Selection, ibps.in', hi: 'बैंकिंग कार्मिक चयन संस्थान (IBPS), ibps.in' }, url: 'https://www.ibps.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice behind this guide', hi: 'इस गाइड की विज्ञप्ति' },
      value: { en: 'SATHEE says its pattern is based on the IBPS RRB notice of 2025 (a language table on the same page is headed CRP RRB XIII). ibps.in did not open for us, so we could not read the IBPS notice itself.', hi: 'SATHEE के अनुसार उसका पैटर्न 2025 की IBPS RRB विज्ञप्ति पर आधारित है (उसी पेज की एक भाषा तालिका पर CRP RRB XIII लिखा है)। ibps.in हमारे लिए नहीं खुली, इसलिए IBPS की विज्ञप्ति ख़ुद नहीं पढ़ पाए।' },
      ref: { en: 'SATHEE IBPS RRB Office Assistants exam pattern page', hi: 'SATHEE IBPS RRB ऑफ़िस असिस्टेंट परीक्षा पैटर्न पेज' },
      url: pattern,
    },
    {
      label: { en: 'Newer round', hi: 'नई भर्ती' },
      value: { en: 'The IBPS home page lists CRP RRBs-XV (online exam call letters posted 15.12.2026). Check its notice for any change.', hi: 'IBPS के होम पेज पर CRP RRBs-XV दिखता है (ऑनलाइन परीक्षा कॉल लेटर 15.12.2026 को)। किसी बदलाव के लिए उसकी विज्ञप्ति देखें।' },
      ref: { en: 'ibps.in home page, regional rural bank news', hi: 'ibps.in होम पेज, क्षेत्रीय ग्रामीण बैंक की सूचनाएँ' },
      url: 'https://www.ibps.in/',
    },
    {
      label: { en: 'Qualifying', hi: 'पास होने की शर्त' },
      value: { en: 'You must clear the minimum cut-off in both tests. On SATHEE\'s page Reasoning has 25 minutes and Numerical Ability 20 minutes.', hi: 'दोनों भागों में न्यूनतम कट-ऑफ़ पार करना ज़रूरी है। SATHEE के पेज पर रीज़निंग के लिए 25 मिनट और संख्यात्मक योग्यता के लिए 20 मिनट हैं।' },
      ref: { en: 'SATHEE page, preliminary exam', hi: 'SATHEE पेज, प्रारंभिक परीक्षा' },
      url: pattern,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: '200 questions, 200 marks, 120 minutes: Reasoning (50 marks), Computer Knowledge (20), General Awareness (40), English or Hindi Language (40, you choose one) and Numerical Ability (50).', hi: '200 प्रश्न, 200 अंक, 120 मिनट: रीज़निंग (50 अंक), कंप्यूटर ज्ञान (20), सामान्य जागरूकता (40), अंग्रेज़ी या हिंदी भाषा (40, एक चुनें) और संख्यात्मक योग्यता (50)।' },
      ref: { en: 'SATHEE page, main exam', hi: 'SATHEE पेज, मुख्य परीक्षा' },
      url: pattern,
    },
  ],
  intro: {
    en: [
      'IBPS RRB Office Assistant (Multipurpose) is the clerk-level exam for Regional Rural Banks, run by IBPS. The preliminary exam has 80 questions for 80 marks in 45 minutes: Reasoning 40 and Numerical Ability 40.',
      'A wrong answer costs one fourth of the mark. There is no English in the prelims; the main exam lets you pick English or Hindi as the language paper.',
    ],
    hi: [
      'IBPS RRB ऑफ़िस असिस्टेंट (बहुउद्देशीय) क्षेत्रीय ग्रामीण बैंकों की क्लर्क स्तर की परीक्षा है, जिसे IBPS कराता है। प्रारंभिक परीक्षा में 45 मिनट में 80 अंक के 80 प्रश्न होते हैं: रीज़निंग 40 और संख्यात्मक योग्यता 40।',
      'गलत उत्तर पर अंक का एक-चौथाई कटता है। प्रारंभिक परीक्षा में अंग्रेज़ी नहीं है; मुख्य परीक्षा में भाषा का पेपर अंग्रेज़ी या हिंदी में से चुन सकते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Only reasoning and maths are in the prelims: give them all your prelims time.',
      'Speed matters: about 34 seconds a question across 80 questions in 45 minutes.',
      'Start general awareness and computer basics early for the main exam.',
    ],
    hi: [
      'प्रारंभिक परीक्षा में सिर्फ़ रीज़निंग और गणित हैं: प्रारंभिक की पूरी तैयारी इन्हीं पर लगाएँ।',
      'रफ़्तार ज़रूरी है: 45 मिनट में 80 प्रश्न, यानी लगभग 34 सेकंड प्रति प्रश्न।',
      'मुख्य परीक्षा के लिए सामान्य जागरूकता और कंप्यूटर की बुनियादी बातें जल्दी शुरू करें।',
    ],
  },
};
