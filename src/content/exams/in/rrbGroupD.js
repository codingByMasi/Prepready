// Exam pack: RRB Group D (Level 1 posts), computer based test pattern.
export default {
  id: 'rrb-group-d',
  country: 'in',
  group: 'railway',
  name: { en: 'RRB Group D', hi: 'RRB Group D' },
  fullName: { en: 'RRB Group D (Railway Level 1 posts)', hi: 'RRB Group D (रेलवे लेवल 1 पद)' },
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  sections: [
    { subject: 'science', name: { en: 'General Science', hi: 'सामान्य विज्ञान' }, questions: 25 },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 25 },
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और रीज़निंग' }, questions: 30 },
    { subject: 'awareness', name: { en: 'General Awareness and Current Affairs', hi: 'सामान्य जागरूकता और करंट अफ़ेयर्स' }, questions: 20 },
  ],
  source: { name: 'SATHEE (IIT Kanpur), RRB Group D exam pattern', url: 'https://rrb.iitk.ac.in/sathee-railway-exams/rrb-exams/rrb-group-d/rrb-details/exam-pattern' },
  official: { name: { en: 'Your regional RRB website, for example rrbahmedabad.gov.in', hi: 'आपके क्षेत्र की RRB वेबसाइट, जैसे rrbahmedabad.gov.in' }, url: 'https://rrbahmedabad.gov.in/' },
  lastChecked: '2026-12-17',
  intro: {
    en: [
      'RRB Group D is the railway exam for Level 1 posts such as track maintainer and helper. It is one computer based test of 100 questions in 90 minutes, and a wrong answer costs one third of a mark.',
      'Maths and reasoning together are 55 of the 100 questions, and they are the easiest marks to secure with practice, because the question types repeat every year.',
    ],
    hi: [
      'RRB Group D रेलवे के लेवल 1 पदों (जैसे ट्रैक मेंटेनर और हेल्पर) की परीक्षा है। इसमें 90 मिनट में 100 प्रश्नों का एक कंप्यूटर आधारित टेस्ट होता है, और हर गलत उत्तर पर एक-तिहाई अंक कटता है।',
      '100 में से 55 प्रश्न गणित और रीज़निंग के होते हैं। ये अभ्यास से सबसे पक्के अंक देते हैं, क्योंकि इनके प्रश्नों के प्रकार हर साल दोहराए जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Practise one maths topic and one reasoning topic each day, with a timer: aim for under 50 seconds a question.',
      'Read the solution of every question you get wrong, then redo the set the next day.',
      'Because of negative marking, skip a question if you cannot narrow it down to two options.',
      'Revise class 9 and 10 NCERT science for the General Science section.',
    ],
    hi: [
      'रोज़ गणित का एक और रीज़निंग का एक टॉपिक टाइमर लगाकर हल करें: हर प्रश्न 50 सेकंड से कम में करने की कोशिश करें।',
      'जो प्रश्न गलत हों उनका हल ज़रूर पढ़ें, फिर अगले दिन वही सेट दोबारा करें।',
      'नेगेटिव मार्किंग की वजह से, अगर दो विकल्पों तक भी न पहुँच पाएँ तो प्रश्न छोड़ दें।',
      'सामान्य विज्ञान के लिए कक्षा 9 और 10 की NCERT विज्ञान दोहराएँ।',
    ],
  },
};
