// Exam pack: IBPS Clerk (Customer Service Associates, CRP CSA-XVI) preliminary exam, from the official IBPS notice of 2026.
const notice = 'https://www.ibps.in/wp-content/uploads/Notification_CRP_CSA_XVI-Final.pdf';
const page = 'https://www.ibps.in/index.php/clerical-cadre-xvi/';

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
    { subject: 'english', name: { en: 'English Language', hi: 'अंग्रेज़ी भाषा' }, questions: 30, minutes: 20 },
    { subject: 'maths', name: { en: 'Numerical Ability', hi: 'संख्यात्मक योग्यता (Numerical Ability)' }, questions: 35, minutes: 20 },
    { subject: 'reasoning', name: { en: 'Reasoning Ability', hi: 'तर्कशक्ति (Reasoning Ability)' }, questions: 35, minutes: 20 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'IBPS, CRP CSA-XVI notice (2026), page 14 (preliminary exam)', url: notice },
  official: { name: { en: 'Institute of Banking Personnel Selection, ibps.in', hi: 'बैंकिंग कार्मिक चयन संस्थान (IBPS), ibps.in' }, url: 'https://www.ibps.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice read', hi: 'पढ़ी गई विज्ञप्ति' },
      value: { en: 'CRP CSA-XVI (2026), for the vacancies of 2027-28. Online registration 01.08.2026 to 21.08.2026. Tentative schedule: prelims October 2026, mains December 2026, provisional allotment March 2027. IBPS posted the prelims result status on 17.12.2026.', hi: 'CRP CSA-XVI (2026), 2027-28 की रिक्तियों के लिए। ऑनलाइन पंजीकरण 01.08.2026 से 21.08.2026। संभावित कार्यक्रम: प्रारंभिक परीक्षा अक्टूबर 2026, मुख्य परीक्षा दिसंबर 2026, अस्थायी आवंटन मार्च 2027। IBPS ने प्रारंभिक परिणाम की सूचना 17.12.2026 को दी।' },
      ref: { en: 'IBPS page for CRP CSA-XVI', hi: 'CRP CSA-XVI का IBPS पेज' },
      url: page,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की विज्ञप्ति)' },
      value: { en: '20 to 28 years on 01.08.2026 (born not earlier than 02.08.1998 and not later than 01.08.2006). Relaxation: SC/ST 5 years, OBC 3, PwBD 10.', hi: '01.08.2026 को 20 से 28 वर्ष (जन्म 02.08.1998 से पहले नहीं और 01.08.2006 के बाद नहीं)। छूट: SC/ST 5 वर्ष, OBC 3, PwBD 10।' },
      ref: { en: '2026 notice, page 3', hi: '2026 की विज्ञप्ति, पेज 3' },
      url: notice,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A degree in any discipline, as on 21.08.2026. You also need proficiency in the local language of the State/UT you apply for (the list is in Annexure III), and computer literacy is compulsory (a certificate, diploma or degree in computers, or computers/IT studied as a subject in school or college).', hi: 'किसी भी विषय में डिग्री, 21.08.2026 तक। जिस राज्य/केंद्रशासित प्रदेश के लिए आवेदन करते हैं, उसकी स्थानीय भाषा में दक्षता भी चाहिए (सूची परिशिष्ट III में है), और कंप्यूटर साक्षरता ज़रूरी है (कंप्यूटर में प्रमाणपत्र, डिप्लोमा या डिग्री, या स्कूल/कॉलेज में कंप्यूटर/IT एक विषय के रूप में पढ़ा हो)।' },
      ref: { en: '2026 notice, page 12', hi: '2026 की विज्ञप्ति, पेज 12' },
      url: notice,
    },
    {
      label: { en: 'Qualifying', hi: 'पास होने की शर्त' },
      value: { en: 'Each of the three prelims tests is timed separately (20 minutes each), and you must qualify in each one.', hi: 'प्रारंभिक परीक्षा के तीनों भागों का समय अलग है (हर एक 20 मिनट), और हर भाग में पास होना ज़रूरी है।' },
      ref: { en: '2026 notice, page 14', hi: '2026 की विज्ञप्ति, पेज 14' },
      url: notice,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: 'Objective, 160 questions, 200 marks, 125 minutes: General/Financial Awareness 40 questions (50 marks, 20 minutes), General English 40 (40 marks, 35 minutes), Reasoning Ability 40 (60 marks, 35 minutes), Quantitative Aptitude 40 (50 marks, 35 minutes). Only main exam marks count for the final list, and you must clear each test and the total.', hi: 'वस्तुनिष्ठ, 160 प्रश्न, 200 अंक, 125 मिनट: सामान्य/वित्तीय जागरूकता 40 प्रश्न (50 अंक, 20 मिनट), सामान्य अंग्रेज़ी 40 (40 अंक, 35 मिनट), तर्कशक्ति 40 (60 अंक, 35 मिनट), संख्यात्मक अभियोग्यता 40 (50 अंक, 35 मिनट)। अंतिम सूची में केवल मुख्य परीक्षा के अंक गिने जाते हैं, और हर भाग व कुल में पास होना ज़रूरी है।' },
      ref: { en: '2026 notice, pages 14 and 16', hi: '2026 की विज्ञप्ति, पेज 14 और 16' },
      url: notice,
    },
    {
      label: { en: 'Negative marking', hi: 'नेगेटिव मार्किंग' },
      value: { en: 'In both prelims and mains, one fourth (0.25) of the marks of a question is cut for each wrong answer. A blank question loses nothing.', hi: 'प्रारंभिक और मुख्य दोनों परीक्षाओं में हर गलत उत्तर पर उस प्रश्न के अंकों का एक-चौथाई (0.25) कटता है। खाली छोड़े प्रश्न पर कोई अंक नहीं कटता।' },
      ref: { en: '2026 notice, page 16, section E', hi: '2026 की विज्ञप्ति, पेज 16, खंड E' },
      url: notice,
    },
    {
      label: { en: 'Application fee', hi: 'आवेदन शुल्क' },
      value: { en: 'Rs. 175 for SC/ST/PwBD/ex-servicemen, Rs. 850 for all others.', hi: 'SC/ST/PwBD/पूर्व सैनिक के लिए ₹175, बाक़ी सभी के लिए ₹850।' },
      ref: { en: '2026 notice, page 13', hi: '2026 की विज्ञप्ति, पेज 13' },
      url: notice,
    },
  ],
  intro: {
    en: [
      'IBPS Clerk is the common exam for Customer Service Associates (clerks) in public sector banks, run by IBPS. The preliminary exam has 100 questions for 100 marks in 60 minutes: English Language 30, Numerical Ability 35 and Reasoning Ability 35.',
      'A wrong answer costs one fourth of the mark. Those who qualify in all three tests go on to the main exam of 160 questions for 200 marks in 125 minutes; only its marks count for the final list.',
    ],
    hi: [
      'IBPS क्लर्क सरकारी बैंकों में ग्राहक सेवा सहयोगी (क्लर्क) की साझा परीक्षा है, जिसे IBPS कराता है। प्रारंभिक परीक्षा में 60 मिनट में 100 अंक के 100 प्रश्न होते हैं: अंग्रेज़ी भाषा 30, संख्यात्मक योग्यता 35 और तर्कशक्ति 35।',
      'गलत उत्तर पर अंक का एक-चौथाई कटता है। जो तीनों भागों में पास होते हैं, वे 125 मिनट में 200 अंक के 160 प्रश्नों वाली मुख्य परीक्षा में जाते हैं; अंतिम सूची में केवल उसी के अंक गिने जाते हैं।',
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
