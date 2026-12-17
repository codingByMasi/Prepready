// Exam pack: IBPS Clerk (Customer Service Associates) preliminary exam; ibps.in could not be read, so the pattern is from SATHEE (IIT Kanpur).
const pattern = 'https://sathee.iitk.ac.in/sathee-bank-exam/bank-exams/ibps-clerk/ibps-details/exam-pattern';
const notice = 'https://ibps.iitk.ac.in/sathee-bank-exam/bank-notification/ibps-clerk';

export default {
  id: 'ibps-clerk',
  country: 'in',
  group: 'banking',
  name: { en: 'IBPS Clerk', hi: 'IBPS क्लर्क' },
  fullName: { en: 'IBPS Customer Service Associates (Clerk) in public sector banks, preliminary exam', hi: 'IBPS ग्राहक सेवा सहयोगी (क्लर्क), सरकारी बैंकों के लिए, प्रारंभिक परीक्षा' },
  minutes: 60,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (one fourth of the mark)', hi: '−0.25 अंक (अंक का एक-चौथाई)' } },
  sections: [
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: 30 },
    { subject: 'maths', name: { en: 'Numerical Ability', hi: 'संख्यात्मक योग्यता (Numerical Ability)' }, questions: 35 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 35 },
  ],
  // The English practice pool (77 questions) is too small for three mocks of this exam without many repeats.
  mock: false,
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SATHEE (IIT Kanpur), IBPS Clerk exam pattern, based on the IBPS CSA notice of 2025', url: pattern },
  official: { name: { en: 'Institute of Banking Personnel Selection, ibps.in', hi: 'बैंकिंग कार्मिक चयन संस्थान (IBPS), ibps.in' }, url: 'https://www.ibps.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice behind this guide', hi: 'इस गाइड की विज्ञप्ति' },
      value: { en: 'IBPS CRP CSA-XV (2025-26), as summarised by SATHEE: preliminary exam in October 2025 and main exam in November 2025.', hi: 'IBPS CRP CSA-XV (2025-26), जैसा SATHEE ने बताया है: प्रारंभिक परीक्षा अक्टूबर 2025 में और मुख्य परीक्षा नवंबर 2025 में।' },
      ref: { en: 'SATHEE IBPS Clerk notification page', hi: 'SATHEE IBPS क्लर्क अधिसूचना पेज' },
      url: notice,
    },
    {
      label: { en: 'Newer round', hi: 'नई भर्ती' },
      value: { en: 'The IBPS home page lists CRP CSA-XVI (result status posted 17.12.2026). We could not open its notice, so check it for any change in the pattern.', hi: 'IBPS के होम पेज पर CRP CSA-XVI दिखता है (परिणाम सूचना 17.12.2026)। इसकी विज्ञप्ति हम खोल नहीं पाए, इसलिए पैटर्न में बदलाव के लिए उसे देखें।' },
      ref: { en: 'ibps.in home page, clerical cadre news', hi: 'ibps.in होम पेज, क्लर्क संवर्ग की सूचनाएँ' },
      url: 'https://www.ibps.in/',
    },
    {
      label: { en: 'Age (2025 notice)', hi: 'आयु (2025 की विज्ञप्ति)' },
      value: { en: '20 to 28 years on 01.08.2025, with relaxation as per the CSA-XV rules.', hi: '01.08.2025 को 20 से 28 वर्ष, CSA-XV के नियमों के अनुसार छूट।' },
      ref: { en: 'SATHEE IBPS Clerk notification page, age limit', hi: 'SATHEE IBPS क्लर्क अधिसूचना पेज, आयु सीमा' },
      url: notice,
    },
    {
      label: { en: 'Qualifying', hi: 'पास होने की शर्त' },
      value: { en: 'Each of the three tests is timed separately (20 minutes each), and you must clear the cut-off in each one.', hi: 'तीनों भागों का समय अलग है (हर एक 20 मिनट), और हर भाग में कट-ऑफ़ पार करना ज़रूरी है।' },
      ref: { en: 'SATHEE IBPS Clerk exam pattern, preliminary exam', hi: 'SATHEE IBPS क्लर्क परीक्षा पैटर्न, प्रारंभिक परीक्षा' },
      url: pattern,
    },
    {
      label: { en: 'Main exam (2025)', hi: 'मुख्य परीक्षा (2025)' },
      value: { en: 'Objective, 200 marks: General/Financial Awareness, General English, Reasoning Ability and Quantitative Aptitude (155 questions in 120 minutes on SATHEE\'s 2025 page). The language of the paper depends on the state; General English is in English only.', hi: 'वस्तुनिष्ठ, 200 अंक: सामान्य/वित्तीय जागरूकता, सामान्य अंग्रेज़ी, तर्कशक्ति और संख्यात्मक अभियोग्यता (SATHEE के 2025 पेज पर 120 मिनट में 155 प्रश्न)। पेपर की भाषा राज्य पर निर्भर है; सामान्य अंग्रेज़ी सिर्फ़ अंग्रेज़ी में होती है।' },
      ref: { en: 'SATHEE IBPS Clerk exam pattern, main exam', hi: 'SATHEE IBPS क्लर्क परीक्षा पैटर्न, मुख्य परीक्षा' },
      url: pattern,
    },
  ],
  intro: {
    en: [
      'IBPS Clerk is the common exam for Customer Service Associates (clerks) in public sector banks, run by IBPS. The preliminary exam has 100 questions for 100 marks in 60 minutes: English Language 30, Numerical Ability 35 and Reasoning Ability 35.',
      'A wrong answer costs one fourth of the mark. Those who clear the cut-off in all three tests go on to the main exam.',
    ],
    hi: [
      'IBPS क्लर्क सरकारी बैंकों में ग्राहक सेवा सहयोगी (क्लर्क) की साझा परीक्षा है, जिसे IBPS कराता है। प्रारंभिक परीक्षा में 60 मिनट में 100 अंक के 100 प्रश्न होते हैं: अंग्रेज़ी भाषा 30, संख्यात्मक योग्यता 35 और तर्कशक्ति 35।',
      'गलत उत्तर पर अंक का एक-चौथाई कटता है। जो तीनों भागों में कट-ऑफ़ पार करते हैं, वे मुख्य परीक्षा में जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'Each test has its own 20 minutes: practise every section with its own timer.',
      'Clearing every sectional cut-off matters more than a high score in one section, so do not leave any section weak.',
      'For the main exam, add daily reading on banking and financial awareness.',
    ],
    hi: [
      'हर भाग के अपने 20 मिनट हैं: हर भाग का अभ्यास अलग टाइमर से करें।',
      'एक भाग में बहुत अच्छे अंक से ज़्यादा ज़रूरी है हर भाग का कट-ऑफ़ पार करना, इसलिए कोई भाग कमज़ोर न छोड़ें।',
      'मुख्य परीक्षा के लिए रोज़ बैंकिंग और वित्तीय जागरूकता पढ़ें।',
    ],
  },
};
