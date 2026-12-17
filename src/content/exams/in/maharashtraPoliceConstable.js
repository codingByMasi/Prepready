// Exam pack: Maharashtra Police Constable (Police Shipai), from the recruitment rules and age orders published on mahapolice.gov.in.
const rules2022 = 'https://www.mahapolice.gov.in/pdfs/recruitment/23062022.pdf';
const ageOrder = 'https://www.mahapolice.gov.in/pdfs/recruitment/03_gr_age_28_33.pdf';
const ageRelax2025 = 'https://www.mahapolice.gov.in/pdfs/recruitment/PC%20RR%20Dt.%2017.10.2025%20Age%20Relex.pdf';

export default {
  id: 'maharashtra-police-constable',
  country: 'in',
  group: 'state',
  state: 'maharashtra',
  name: { en: 'Maharashtra Police Constable', hi: 'महाराष्ट्र पुलिस कांस्टेबल' },
  fullName: { en: 'Maharashtra Police Constable (Police Shipai), written test under the 2022 recruitment rules', hi: 'महाराष्ट्र पुलिस कांस्टेबल (पुलिस शिपाई), 2022 के भर्ती नियमों के तहत लिखित परीक्षा' },
  // The 2022 rules give 100 marks and 90 minutes but not the question count, marks per subject or negative marking, so there is no mock test.
  patternConfirmed: false,
  minutes: 90,
  marksPerQuestion: null,
  totalMarks: 100,
  negative: { value: null, label: { en: 'negative marking not stated in the rules we read', hi: 'जो नियम हमने पढ़े, उनमें नेगेटिव मार्किंग नहीं बताई गई' } },
  sections: [
    { subject: 'maths', name: { en: 'Arithmetic', hi: 'अंकगणित' }, questions: null },
    { subject: 'awareness', name: { en: 'General Knowledge and Current Affairs', hi: 'सामान्य ज्ञान और सामयिक घटनाएँ' }, questions: null },
    { subject: 'reasoning', name: { en: 'Intelligence Test', hi: 'बुद्धिमत्ता परीक्षा' }, questions: null },
    // Marathi has no practice bank on the site.
    { subject: 'language', name: { en: 'Marathi Grammar', hi: 'मराठी व्याकरण' }, questions: null },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'Maharashtra Police Constables (Recruitment) (First Amendment) Rules, 2022, Home Department notification of 23.06.2022, rule 4', url: rules2022 },
  official: { name: { en: 'Maharashtra Police, mahapolice.gov.in', hi: 'महाराष्ट्र पुलिस, mahapolice.gov.in' }, url: 'https://www.mahapolice.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Order of tests', hi: 'परीक्षाओं का क्रम' },
      value: { en: 'Physical test first, then the written test. Candidates who meet the physical and educational conditions take the physical test; those with at least 50% in it are called to the written test in the ratio 1:10 of the vacancies in each category.', hi: 'पहले शारीरिक परीक्षा, फिर लिखित परीक्षा। जो उम्मीदवार शारीरिक और शैक्षिक शर्तें पूरी करते हैं, वे शारीरिक परीक्षा देते हैं; उसमें कम से कम 50% पाने वालों को हर वर्ग की रिक्तियों के 1:10 अनुपात में लिखित परीक्षा के लिए बुलाया जाता है।' },
      ref: { en: '2022 rules, rule 4(1) and 4(2)(A)', hi: '2022 के नियम, नियम 4(1) और 4(2)(A)' },
      url: rules2022,
    },
    {
      label: { en: 'Physical test (50 marks)', hi: 'शारीरिक परीक्षा (50 अंक)' },
      value: { en: 'Men: 1600 m run (20 marks), 100 m run (15) and shot put (15). Women: 800 m run (20), 100 m run (15) and shot put (15).', hi: 'पुरुष: 1600 मीटर दौड़ (20 अंक), 100 मीटर दौड़ (15) और गोला फेंक (15)। महिला: 800 मीटर दौड़ (20), 100 मीटर दौड़ (15) और गोला फेंक (15)।' },
      ref: { en: '2022 rules, rule 4(1)', hi: '2022 के नियम, नियम 4(1)' },
      url: rules2022,
    },
    {
      label: { en: 'Written test (100 marks)', hi: 'लिखित परीक्षा (100 अंक)' },
      value: { en: 'Multiple-choice, in Marathi, 90 minutes, on Arithmetic, General Knowledge and Current Affairs, Intelligence Test and Marathi Grammar. At least 40% is needed to pass.', hi: 'बहुविकल्पीय, मराठी में, 90 मिनट, अंकगणित, सामान्य ज्ञान और सामयिक घटनाएँ, बुद्धिमत्ता परीक्षा और मराठी व्याकरण पर। पास होने के लिए कम से कम 40% ज़रूरी है।' },
      ref: { en: '2022 rules, rule 4(2)(B), (C) and (D)', hi: '2022 के नियम, नियम 4(2)(B), (C) और (D)' },
      url: rules2022,
    },
    {
      label: { en: 'Final merit', hi: 'अंतिम मेरिट' },
      value: { en: 'Each police unit\'s selection board combines the physical and written test marks to make the merit list.', hi: 'हर पुलिस इकाई का चयन मंडल शारीरिक और लिखित परीक्षा के अंक जोड़कर मेरिट सूची बनाता है।' },
      ref: { en: '2022 rules, rule 4(3)', hi: '2022 के नियम, नियम 4(3)' },
      url: rules2022,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: { en: 'At least 18 years. Upper limit 28 years for the Open category and 33 years for Backward Class candidates.', hi: 'कम से कम 18 वर्ष। ऊपरी सीमा खुले (Open) वर्ग के लिए 28 वर्ष और पिछड़ा वर्ग के उम्मीदवारों के लिए 33 वर्ष।' },
      ref: { en: 'Home Department order of 22.02.2016, amending rule 3(1)(A) of the 2011 constable recruitment rules', hi: 'गृह विभाग का 22.02.2016 का आदेश, जो 2011 के कांस्टेबल भर्ती नियमों के नियम 3(1)(A) को बदलता है' },
      url: ageOrder,
    },
    {
      label: { en: 'One-time age relaxation (2024 and 2025 vacancies)', hi: 'एक बार की आयु छूट (2024 और 2025 की रिक्तियाँ)' },
      value: { en: 'As a one-time measure, candidates of all categories who crossed the upper age limit between 1 January 2022 and 31 December 2025 may take part in the recruitment for the vacancies of calendar years 2024 and 2025.', hi: 'एक बार के उपाय के रूप में, सभी वर्गों के वे उम्मीदवार जो 1 जनवरी 2022 से 31 दिसंबर 2025 के बीच ऊपरी आयु सीमा पार कर चुके हैं, कैलेंडर वर्ष 2024 और 2025 की रिक्तियों की भर्ती में भाग ले सकते हैं।' },
      ref: { en: 'Amendment to rule 3(1)(A), order of 17.10.2025 (gazette of 20.10.2025)', hi: 'नियम 3(1)(A) में संशोधन, 17.10.2025 का आदेश (20.10.2025 का राजपत्र)' },
      url: ageRelax2025,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions the written test has, the marks for each subject, and whether a wrong answer loses marks: the 2022 rules do not say.',
      'Education, height and chest limits, and the number of posts: the current recruitment notice on the Maharashtra Police site could not be read here (its text did not come through), and the 2011 rules are a scanned image.',
      'Bonus marks for an NCC certificate: the rules page lists an amendment on this, but the amendment itself is a scanned image we could not read.',
    ],
    hi: [
      'लिखित परीक्षा में कितने प्रश्न हैं, हर विषय के अंक, और गलत उत्तर पर अंक कटते हैं या नहीं: 2022 के नियमों में यह नहीं लिखा।',
      'शिक्षा, लंबाई और सीने की सीमा, और पदों की संख्या: महाराष्ट्र पुलिस की वेबसाइट पर मौजूदा भर्ती विज्ञप्ति यहाँ पढ़ी नहीं जा सकी (उसका टेक्स्ट नहीं मिला), और 2011 के नियम स्कैन की गई तस्वीर हैं।',
      'NCC प्रमाणपत्र के बोनस अंक: नियमों वाले पेज पर इस पर एक संशोधन दिखता है, पर संशोधन ख़ुद स्कैन की गई तस्वीर है जिसे हम पढ़ नहीं पाए।',
    ],
  },
  intro: {
    en: [
      'Maharashtra Police Constable (Police Shipai) recruits constables for the Maharashtra Police. Under the 2022 recruitment rules, candidates first take a 50-mark physical test, and only those with at least 50% in it go on to the written test.',
      'The written test is 100 marks in 90 minutes, in Marathi, on four subjects: Arithmetic, General Knowledge and Current Affairs, Intelligence Test and Marathi Grammar. The physical and written marks together make the merit list.',
    ],
    hi: [
      'महाराष्ट्र पुलिस कांस्टेबल (पुलिस शिपाई) भर्ती से महाराष्ट्र पुलिस में कांस्टेबल भर्ती होते हैं। 2022 के भर्ती नियमों के अनुसार उम्मीदवार पहले 50 अंकों की शारीरिक परीक्षा देते हैं, और उसमें कम से कम 50% पाने वाले ही लिखित परीक्षा तक जाते हैं।',
      'लिखित परीक्षा 90 मिनट में 100 अंकों की होती है, मराठी में, चार विषयों पर: अंकगणित, सामान्य ज्ञान और सामयिक घटनाएँ, बुद्धिमत्ता परीक्षा और मराठी व्याकरण। शारीरिक और लिखित अंक मिलकर मेरिट सूची बनाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'The physical test comes first and counts in the merit: practise the 1600 m (men) or 800 m (women) run, the 100 m run and the shot put.',
      'The written test is in Marathi, so practise Marathi grammar and read maths and reasoning terms in Marathi too.',
      'Use the maths and reasoning sets here for Arithmetic and the Intelligence Test; the method is the same in any language.',
    ],
    hi: [
      'शारीरिक परीक्षा पहले होती है और मेरिट में गिनी जाती है: 1600 मीटर (पुरुष) या 800 मीटर (महिला) दौड़, 100 मीटर दौड़ और गोला फेंक का अभ्यास करें।',
      'लिखित परीक्षा मराठी में होती है, इसलिए मराठी व्याकरण का अभ्यास करें और गणित और रीज़निंग के शब्द भी मराठी में पढ़ें।',
      'अंकगणित और बुद्धिमत्ता परीक्षा के लिए यहाँ के गणित और रीज़निंग सेट इस्तेमाल करें; तरीका हर भाषा में एक ही है।',
    ],
  },
};
