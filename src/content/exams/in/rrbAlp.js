// Exam pack: RRB Assistant Loco Pilot (ALP), first stage CBT (CBT 1), from the official CEN 01/2026 notice (guide only).
const cen2026 = 'https://www.rrbcdg.gov.in/uploads/2026/01-ALP/012026ALP-CEN.pdf';

export default {
  id: 'rrb-alp',
  country: 'in',
  group: 'railway',
  setsFrom: ['rrb-group-d', 'rrb-ntpc'],
  name: { en: 'RRB ALP', hi: 'RRB ALP' },
  fullName: { en: 'RRB Assistant Loco Pilot (ALP), first stage (CBT 1)', hi: 'RRB सहायक लोको पायलट (ALP), पहला चरण (CBT 1)' },
  // The notice gives only the total for CBT 1, not how many questions each subject has, so there is no mock test.
  patternConfirmed: false,
  minutes: 60,
  marksPerQuestion: 1,
  totalQuestions: 75,
  totalMarks: 75,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  sections: [
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: null },
    { subject: 'reasoning', name: { en: 'Mental Ability', hi: 'मानसिक योग्यता' }, questions: null },
    { subject: 'science', name: { en: 'General Science', hi: 'सामान्य विज्ञान' }, questions: null },
  ],
  source: { name: 'Railway Recruitment Boards, CEN 01/2026 (Assistant Loco Pilot), para 12.1', url: cen2026 },
  official: { name: { en: 'Railway Recruitment Board Chandigarh, rrbcdg.gov.in (or your regional RRB website)', hi: 'रेलवे भर्ती बोर्ड चंडीगढ़, rrbcdg.gov.in (या आपके क्षेत्र की RRB वेबसाइट)' }, url: 'https://www.rrbcdg.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'CBT 1 (2026 notice)', hi: 'CBT 1 (2026 की सूचना)' },
      value: { en: '75 questions, 75 marks (1 mark each), 60 minutes, 1/3 mark cut for each wrong answer. It is a screening test only: its marks do not count in the final merit.', hi: '75 प्रश्न, 75 अंक (हर प्रश्न 1 अंक), 60 मिनट, हर गलत उत्तर पर 1/3 अंक कटता है। यह केवल छँटनी (स्क्रीनिंग) परीक्षा है: इसके अंक अंतिम मेरिट में नहीं जुड़ते।' },
      ref: { en: 'CEN 01/2026, para 12.1', hi: 'CEN 01/2026, पैरा 12.1' },
      url: cen2026,
    },
    {
      label: { en: 'Minimum marks to qualify in CBT 1', hi: 'CBT 1 में पास होने के न्यूनतम अंक' },
      value: { en: 'UR and EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%.', hi: 'UR और EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%।' },
      ref: { en: 'CEN 01/2026, para 12.1', hi: 'CEN 01/2026, पैरा 12.1' },
      url: cen2026,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'CBT 1, then CBT 2, then a Computer Based Aptitude Test (CBAT), then document verification and a medical examination.', hi: 'CBT 1, फिर CBT 2, फिर कंप्यूटर आधारित अभिक्षमता परीक्षा (CBAT), फिर दस्तावेज़ सत्यापन और चिकित्सा परीक्षा।' },
      ref: { en: 'CEN 01/2026, para 12(b)', hi: 'CEN 01/2026, पैरा 12(b)' },
      url: cen2026,
    },
    {
      label: { en: 'CBT 2', hi: 'CBT 2' },
      value: { en: '175 questions in 2 hours 30 minutes, 1/3 mark cut for a wrong answer. Part A: 100 questions in 90 minutes (Mathematics, General Intelligence and Reasoning, Basic Science and Engineering). Part B: 75 questions in 60 minutes on the trade syllabus; it only has to be passed, with 35%.', hi: '2 घंटे 30 मिनट में 175 प्रश्न, गलत उत्तर पर 1/3 अंक कटता है। भाग A: 90 मिनट में 100 प्रश्न (गणित, सामान्य बुद्धि और तर्क, बुनियादी विज्ञान और इंजीनियरिंग)। भाग B: ट्रेड के पाठ्यक्रम पर 60 मिनट में 75 प्रश्न; इसमें केवल 35% के साथ पास होना है।' },
      ref: { en: 'CEN 01/2026, para 12.2', hi: 'CEN 01/2026, पैरा 12.2' },
      url: cen2026,
    },
    {
      label: { en: 'CBAT and final merit', hi: 'CBAT और अंतिम मेरिट' },
      value: { en: 'Candidates equal to 8 times the vacancies are called for CBAT, from Part A marks of CBT 2. A T-score of at least 42 is needed in each test battery, with no negative marking. Final merit gives CBT 2 Part A and CBAT equal weight (50:50).', hi: 'CBT 2 के भाग A के अंकों से रिक्तियों के 8 गुना उम्मीदवार CBAT के लिए बुलाए जाते हैं। हर टेस्ट बैटरी में कम से कम 42 का T-स्कोर चाहिए, और इसमें नेगेटिव मार्किंग नहीं है। अंतिम मेरिट में CBT 2 भाग A और CBAT को बराबर (50:50) महत्व मिलता है।' },
      ref: { en: 'CEN 01/2026, paras 12.3 and 12.4', hi: 'CEN 01/2026, पैरा 12.3 और 12.4' },
      url: cen2026,
    },
    {
      label: { en: 'Age (2026 notice)', hi: 'आयु (2026 की सूचना)' },
      value: { en: '18 to 30 years on 01.07.2026, with the usual relaxations for reserved categories.', hi: '01.07.2026 को 18 से 30 वर्ष, आरक्षित वर्गों को नियम के अनुसार छूट।' },
      ref: { en: 'CEN 01/2026, paras 5.0 to 5.2', hi: 'CEN 01/2026, पैरा 5.0 से 5.2' },
      url: cen2026,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: '10th pass plus ITI (NCVT/SCVT) or Course Completed Act Apprenticeship in the listed trades, or 10th pass plus a three-year diploma (or degree) in Mechanical, Electrical, Electronics or Automobile Engineering.', hi: '10वीं पास के साथ सूचीबद्ध ट्रेड में ITI (NCVT/SCVT) या कोर्स कम्प्लीटेड एक्ट अप्रेंटिसशिप, या 10वीं पास के साथ मैकेनिकल, इलेक्ट्रिकल, इलेक्ट्रॉनिक्स या ऑटोमोबाइल इंजीनियरिंग में तीन साल का डिप्लोमा (या डिग्री)।' },
      ref: { en: 'CEN 01/2026, Annexure A', hi: 'CEN 01/2026, अनुलग्नक A' },
      url: cen2026,
    },
    {
      label: { en: 'Vacancies and dates (2026 notice)', hi: 'रिक्तियाँ और तारीख़ें (2026 की सूचना)' },
      value: { en: '11,127 posts across all RRBs. Online applications were open from 15.05.2026 to 14.06.2026.', hi: 'सभी RRB में कुल 11,127 पद। ऑनलाइन आवेदन 15.05.2026 से 14.06.2026 तक खुले थे।' },
      ref: { en: 'CEN 01/2026, first table and important dates', hi: 'CEN 01/2026, पहली तालिका और महत्वपूर्ण तारीख़ें' },
      url: cen2026,
    },
  ],
  pay: [
    {
      label: { en: 'Assistant Loco Pilot', hi: 'सहायक लोको पायलट' },
      value: { en: 'Pay Level 2 (7th CPC), initial pay Rs 19,900. Medical standard A-1.', hi: 'पे लेवल 2 (7वाँ वेतन आयोग), प्रारंभिक वेतन ₹19,900। चिकित्सा मानक A-1।' },
      ref: { en: 'CEN 01/2026, first table', hi: 'CEN 01/2026, पहली तालिका' },
      url: cen2026,
    },
  ],
  syllabus: [
    {
      name: { en: 'Mathematics', hi: 'गणित' },
      topics: {
        en: ['Number system', 'BODMAS', 'Decimals', 'Fractions', 'LCM and HCF', 'Ratio and proportion', 'Percentages', 'Mensuration', 'Time and work', 'Time and distance', 'Simple and compound interest', 'Profit and loss', 'Algebra', 'Geometry and trigonometry', 'Elementary statistics', 'Square root', 'Age calculations', 'Calendar and clock', 'Pipes and cistern'],
        hi: ['संख्या पद्धति', 'BODMAS', 'दशमलव', 'भिन्न', 'LCM और HCF', 'अनुपात और समानुपात', 'प्रतिशत', 'क्षेत्रमिति', 'समय और कार्य', 'समय और दूरी', 'साधारण और चक्रवृद्धि ब्याज', 'लाभ और हानि', 'बीजगणित', 'ज्यामिति और त्रिकोणमिति', 'प्रारंभिक सांख्यिकी', 'वर्गमूल', 'आयु संबंधी गणना', 'कैलेंडर और घड़ी', 'पाइप और टंकी'],
      },
    },
    {
      name: { en: 'Mental Ability', hi: 'मानसिक योग्यता' },
      topics: {
        en: ['Analogies', 'Alphabetical and number series', 'Coding and decoding', 'Mathematical operations', 'Relationships', 'Syllogism', 'Jumbling', 'Venn diagram', 'Data interpretation and sufficiency', 'Conclusions and decision making', 'Similarities and differences', 'Analytical reasoning', 'Classification', 'Directions', 'Statement, arguments and assumptions'],
        hi: ['सादृश्यता (एनालॉजी)', 'वर्णमाला और संख्या श्रृंखला', 'कोडिंग और डिकोडिंग', 'गणितीय संक्रियाएँ', 'संबंध', 'न्याय निगमन (सिलोजिज़्म)', 'जंबलिंग', 'वेन आरेख', 'आँकड़ों की व्याख्या और पर्याप्तता', 'निष्कर्ष और निर्णय लेना', 'समानताएँ और अंतर', 'विश्लेषणात्मक तर्क', 'वर्गीकरण', 'दिशाएँ', 'कथन, तर्क और पूर्वधारणाएँ'],
      },
    },
    {
      name: { en: 'General Science', hi: 'सामान्य विज्ञान' },
      topics: {
        en: ['Physics, Chemistry and Life Sciences of 10th standard level'],
        hi: ['10वीं कक्षा के स्तर की भौतिकी, रसायन विज्ञान और जीव विज्ञान'],
      },
    },
  ],
  syllabusSource: { name: 'Railway Recruitment Boards, CEN 01/2026 (Assistant Loco Pilot), para 12.1', url: cen2026 },
  notConfirmed: {
    en: [
      'How many of the 75 CBT 1 questions come from each subject: the notice gives only the total.',
      'The 2025 notice (CEN 01/2025) listed General Awareness as a fourth CBT 1 subject. The 2026 notice lists only Mathematics, Mental Ability and General Science, so this guide follows the 2026 notice.',
      'CBT 2 Part B is a trade test (for example fitter or electrician) that this site cannot practise.',
    ],
    hi: [
      'CBT 1 के 75 प्रश्नों में से हर विषय से कितने प्रश्न आते हैं: सूचना में केवल कुल संख्या दी है।',
      '2025 की सूचना (CEN 01/2025) में CBT 1 का चौथा विषय सामान्य जागरूकता भी था। 2026 की सूचना में केवल गणित, मानसिक योग्यता और सामान्य विज्ञान हैं, इसलिए यह गाइड 2026 की सूचना पर आधारित है।',
      'CBT 2 का भाग B ट्रेड की परीक्षा है (जैसे फिटर या इलेक्ट्रीशियन), जिसका अभ्यास इस साइट पर नहीं हो सकता।',
    ],
  },
  intro: {
    en: [
      'RRB ALP is the railway exam for Assistant Loco Pilot posts. The 2026 notice (CEN 01/2026) was for 11,127 posts at Pay Level 2.',
      'The first stage, CBT 1, has 75 questions in 60 minutes on Mathematics, Mental Ability and General Science. It only decides who goes on to CBT 2; the final merit comes from CBT 2 Part A and the aptitude test (CBAT).',
    ],
    hi: [
      'RRB ALP रेलवे में सहायक लोको पायलट पदों की भर्ती परीक्षा है। 2026 की सूचना (CEN 01/2026) पे लेवल 2 के 11,127 पदों के लिए थी।',
      'पहले चरण CBT 1 में 60 मिनट में गणित, मानसिक योग्यता और सामान्य विज्ञान के 75 प्रश्न होते हैं। इससे केवल यह तय होता है कि कौन CBT 2 में जाएगा; अंतिम मेरिट CBT 2 के भाग A और अभिक्षमता परीक्षा (CBAT) से बनती है।',
    ],
  },
  prepTips: {
    en: [
      'You get 48 seconds a question in CBT 1 (75 questions in 60 minutes), so practise maths and reasoning sets with a timer.',
      'General Science is at class 10 level: revise class 9 and 10 NCERT physics, chemistry and biology.',
      'A wrong answer costs 1/3 mark, so skip a question you cannot narrow down.',
      'Do not leave CBT 2 for later: Part A carries half of the final merit, and Part B needs your ITI or diploma trade subjects.',
    ],
    hi: [
      'CBT 1 में हर प्रश्न के लिए 48 सेकंड मिलते हैं (60 मिनट में 75 प्रश्न), इसलिए गणित और रीज़निंग के सेट टाइमर लगाकर करें।',
      'सामान्य विज्ञान कक्षा 10 के स्तर का है: कक्षा 9 और 10 की NCERT भौतिकी, रसायन और जीव विज्ञान दोहराएँ।',
      'गलत उत्तर पर 1/3 अंक कटता है, इसलिए जिस प्रश्न में विकल्प कम न कर पाएँ उसे छोड़ दें।',
      'CBT 2 को बाद के लिए न छोड़ें: अंतिम मेरिट का आधा हिस्सा भाग A से आता है, और भाग B में आपके ITI या डिप्लोमा ट्रेड के विषय आते हैं।',
    ],
  },
};
