// Exam pack: RBI Officers in Grade B (DR) General, Phase I, from the Panel Year 2026 advertisement and the RBI information handout for Phase I.
const notice = 'https://www.rbi.org.in/scripts/BS_ViewContent.aspx?Id=4997';
const scheme = 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/DEPR29042026_A2.pdf';
const handout = 'https://rbidocs.rbi.org.in/rdocs/content/pdfs/01InformationHandout05062026_ENG.pdf';

export default {
  id: 'rbi-grade-b',
  country: 'in',
  group: 'banking',
  name: { en: 'RBI Grade B', hi: 'RBI ग्रेड B' },
  fullName: { en: 'Reserve Bank of India, Officers in Grade B (DR), General cadre, Phase I', hi: 'भारतीय रिज़र्व बैंक, ग्रेड \'बी\' (सीधी भर्ती) अधिकारी, सामान्य संवर्ग, चरण I' },
  minutes: 120,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark (1/4th of the mark)', hi: '−0.25 अंक (अंक का 1/4)' } },
  sections: [
    { subject: 'awareness', name: { en: 'General Awareness (25 minutes)', hi: 'सामान्य जागरूकता (25 मिनट)' }, questions: 80 },
    { subject: 'english', name: { en: 'English Language (25 minutes)', hi: 'अंग्रेज़ी भाषा (25 मिनट)' }, questions: 30 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude (25 minutes)', hi: 'संख्यात्मक अभियोग्यता (Quantitative Aptitude) (25 मिनट)' }, questions: 30 },
    { subject: 'reasoning', name: { en: 'Reasoning (45 minutes)', hi: 'तर्कशक्ति (Reasoning) (45 मिनट)' }, questions: 60 },
  ],
  // General Awareness in RBI officer exams is about current affairs, the economy and banking, which our general awareness sets do not cover, so there is no mock test.
  mock: false,
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'RBI, Grade B (DR) General Panel Year 2026, information handout for Phase I (05.06.2026), page 1', url: handout },
  official: { name: { en: 'Reserve Bank of India, rbi.org.in', hi: 'भारतीय रिज़र्व बैंक, rbi.org.in' }, url: 'https://www.rbi.org.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Notice read', hi: 'पढ़ी गई विज्ञप्ति' },
      value: { en: 'Advertisement RBISB/DA/01/2026-27, Panel Year 2026: 40 posts in the General cadre. Phase I was set for 13 June 2026 and Phase II for 25 July 2026.', hi: 'विज्ञापन RBISB/DA/01/2026-27, पैनल वर्ष 2026: सामान्य संवर्ग में 40 पद। चरण I 13 जून 2026 और चरण II 25 जुलाई 2026 के लिए तय था।' },
      ref: { en: 'Panel Year 2026 notice, para 1 and para 2', hi: 'पैनल वर्ष 2026 विज्ञप्ति, पैरा 1 और पैरा 2' },
      url: notice,
    },
    {
      label: { en: 'Phase I', hi: 'चरण I' },
      value: { en: 'One online objective paper of 200 questions for 200 marks in 120 minutes: General Awareness 80 questions (25 minutes), English Language 30 (25 minutes), Quantitative Aptitude 30 (25 minutes) and Reasoning 60 (45 minutes). Each test has its own time and five options per question. You must pass each test and the aggregate cut-off.', hi: '120 मिनट में 200 अंक के 200 प्रश्नों का एक ऑनलाइन वस्तुनिष्ठ पेपर: सामान्य जागरूकता 80 प्रश्न (25 मिनट), अंग्रेज़ी भाषा 30 (25 मिनट), संख्यात्मक अभियोग्यता 30 (25 मिनट) और रीज़निंग 60 (45 मिनट)। हर भाग का अपना समय है और हर प्रश्न के पाँच विकल्प हैं। हर भाग और कुल का कट-ऑफ़ पार करना ज़रूरी है।' },
      ref: { en: 'Phase I information handout (05.06.2026), page 1; Appendix II, page 34, section (i)', hi: 'चरण I सूचना पुस्तिका (05.06.2026), पेज 1; परिशिष्ट II, पेज 34, खंड (i)' },
      url: handout,
    },
    {
      label: { en: 'Negative marking (Phase I)', hi: 'नेगेटिव मार्किंग (चरण I)' },
      value: { en: 'For every wrong answer, 1/4th of the marks of that question is cut.', hi: 'हर गलत उत्तर पर उस प्रश्न के अंकों का 1/4 कटता है।' },
      ref: { en: 'Phase I information handout (05.06.2026), page 1', hi: 'चरण I सूचना पुस्तिका (05.06.2026), पेज 1' },
      url: handout,
    },
    {
      label: { en: 'Phase II', hi: 'चरण II' },
      value: { en: 'Three papers of 100 marks each: Paper I Economic and Social Issues and Paper III General Finance and Management (each 30 objective questions for 50 marks in 30 minutes plus a 50-mark descriptive part in 90 minutes), and Paper II English Writing Skills (descriptive, 90 minutes).', hi: '100-100 अंक के तीन पेपर: पेपर I आर्थिक और सामाजिक मुद्दे और पेपर III सामान्य वित्त और प्रबंधन (हर एक में 30 मिनट में 50 अंक के 30 वस्तुनिष्ठ प्रश्न और 90 मिनट में 50 अंक का वर्णनात्मक भाग), और पेपर II अंग्रेज़ी लेखन कौशल (वर्णनात्मक, 90 मिनट)।' },
      ref: { en: 'Appendix II, page 35, section (ii)', hi: 'परिशिष्ट II, पेज 35, खंड (ii)' },
      url: scheme,
    },
    {
      label: { en: 'Interview and final list', hi: 'इंटरव्यू और अंतिम सूची' },
      value: { en: 'Interview of 75 marks. The final list adds Phase II and interview marks. A personality assessment before the interview carries no marks.', hi: '75 अंक का इंटरव्यू। अंतिम सूची में चरण II और इंटरव्यू के अंक जुड़ते हैं। इंटरव्यू से पहले का व्यक्तित्व आकलन बिना अंकों का है।' },
      ref: { en: 'Appendix II, pages 35 and 36, section (iii)', hi: 'परिशिष्ट II, पेज 35 और 36, खंड (iii)' },
      url: scheme,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: { en: 'At least 21 and under 30 on 01.04.2026 (born 02.04.1996 to 01.04.2005), with relaxation as in para 4(b).', hi: '01.04.2026 को कम से कम 21 और 30 से कम (जन्म 02.04.1996 से 01.04.2005), पैरा 4(b) के अनुसार छूट।' },
      ref: { en: 'Panel Year 2026 notice, para 4(a)', hi: 'पैनल वर्ष 2026 विज्ञप्ति, पैरा 4(a)' },
      url: notice,
    },
    {
      label: { en: 'Education (General cadre)', hi: 'शिक्षा (सामान्य संवर्ग)' },
      value: { en: 'Graduation in any discipline with at least 60% marks, or post-graduation with at least 55% (lower minimums for SC/ST/PwBD).', hi: 'किसी भी विषय में कम से कम 60% अंकों के साथ स्नातक, या कम से कम 55% के साथ स्नातकोत्तर (SC/ST/PwBD के लिए कम सीमा)।' },
      ref: { en: 'Panel Year 2026 notice, para 5', hi: 'पैनल वर्ष 2026 विज्ञप्ति, पैरा 5' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'Grade B officer', hi: 'ग्रेड B अधिकारी' },
      value: { en: 'Starting basic pay ₹78,450 a month; initial gross pay about ₹1,54,936 a month without HRA.', hi: 'शुरुआती मूल वेतन ₹78,450 प्रति माह; HRA के बिना शुरुआती कुल वेतन लगभग ₹1,54,936 प्रति माह।' },
      ref: { en: 'Panel Year 2026 notice, para 19', hi: 'पैनल वर्ष 2026 विज्ञप्ति, पैरा 19' },
      url: notice,
    },
  ],
  intro: {
    en: [
      'RBI Grade B (General) is the Reserve Bank of India exam for officers. Phase I is one online paper of 200 questions for 200 marks in 120 minutes: General Awareness 80, English Language 30, Quantitative Aptitude 30 and Reasoning 60. A wrong answer costs 1/4th of the mark.',
      'Phase I only shortlists for Phase II, which has papers on economic and social issues, English writing, and finance and management. The final list adds Phase II and a 75-mark interview.',
    ],
    hi: [
      'RBI ग्रेड B (सामान्य) भारतीय रिज़र्व बैंक में अधिकारी पद की परीक्षा है। चरण I, 120 मिनट में 200 अंक के 200 प्रश्नों का एक ऑनलाइन पेपर है: सामान्य जागरूकता 80, अंग्रेज़ी भाषा 30, संख्यात्मक अभियोग्यता 30 और रीज़निंग 60। गलत उत्तर पर अंक का 1/4 कटता है।',
      'चरण I सिर्फ़ चरण II के लिए चुनता है, जिसमें आर्थिक और सामाजिक मुद्दे, अंग्रेज़ी लेखन, और वित्त और प्रबंधन के पेपर हैं। अंतिम सूची में चरण II और 75 अंक का इंटरव्यू जुड़ता है।',
    ],
  },
  prepTips: {
    en: [
      'For General Awareness, read current affairs and business news every day.',
      'You must clear every Phase I test and the total, so practise English, maths and reasoning sets each week.',
      'Begin Phase II preparation early, especially writing practice for the descriptive parts.',
    ],
    hi: [
      'सामान्य जागरूकता के लिए रोज़ करंट अफ़ेयर्स और व्यापार की ख़बरें पढ़ें।',
      'चरण I के हर भाग और कुल में पास होना है, इसलिए हर हफ़्ते अंग्रेज़ी, गणित और रीज़निंग के सेट करें।',
      'चरण II की तैयारी जल्दी शुरू करें, ख़ासकर वर्णनात्मक भाग के लिए लिखने का अभ्यास।',
    ],
  },
};
