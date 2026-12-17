// Exam pack: Indian Navy Agniveer (MR) online test (INET), from the 02/2024 batch advertisement, the newest official one we could read.
const advt = 'https://cbcindia.gov.in/cbc/public/uploads/client-request/English-10701-11-0002-2425-66333747b9cf0-1714632519-creatives.pdf';

export default {
  id: 'navy-agniveer-mr',
  country: 'in',
  group: 'defence',
  name: { en: 'Navy Agniveer MR', hi: 'नौसेना अग्निवीर MR' },
  fullName: { en: 'Indian Navy Agniveer (Matric Recruit), online test INET', hi: 'भारतीय नौसेना अग्निवीर (मैट्रिक रिक्रूट), ऑनलाइन परीक्षा INET' },
  // The advertisement does not give the number of questions in each section, and it is from 2024, so there is no mock test.
  patternConfirmed: false,
  minutes: 30,
  marksPerQuestion: 1,
  totalQuestions: 50,
  totalMarks: 50,
  negative: { value: 0.25, label: { en: '−0.25 mark (02/2024 advertisement)', hi: '−0.25 अंक (02/2024 का विज्ञापन)' } },
  sections: [
    { subject: 'maths', bank: ['maths', 'science'], name: { en: 'Science and Mathematics', hi: 'विज्ञान और गणित' }, questions: null },
    { subject: 'awareness', name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: null },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'Indian Navy, Agniveer (MR) 02/2024 batch advertisement, published by the Central Bureau of Communication (cbcindia.gov.in)', url: advt },
  official: { name: { en: 'Indian Navy, joinindiannavy.gov.in', hi: 'भारतीय नौसेना, joinindiannavy.gov.in' }, url: 'https://www.joinindiannavy.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'INET (02/2024 batch)', hi: 'INET (02/2024 बैच)' },
      value: { en: '50 multiple choice questions, 1 mark each, in Hindi and English, in two sections: Science and Mathematics, and General Awareness. Class 10 level, 30 minutes. 0.25 of a mark is cut for a wrong answer. Each section and the total must be passed.', hi: '50 बहुविकल्पीय प्रश्न, हर एक 1 अंक का, हिंदी और अंग्रेज़ी में, दो भागों में: विज्ञान और गणित, और सामान्य जागरूकता। कक्षा 10 स्तर, 30 मिनट। गलत उत्तर पर 0.25 अंक कटता है। हर भाग और कुल अंक दोनों में पास होना ज़रूरी है।' },
      ref: { en: '02/2024 advertisement, Stage I (INET)', hi: '02/2024 का विज्ञापन, चरण I (INET)' },
      url: advt,
    },
    {
      label: { en: 'Education (02/2024)', hi: 'शिक्षा (02/2024)' },
      value: { en: 'Class 10 (matriculation) with at least 50% in aggregate from a recognised board.', hi: 'मान्यता प्राप्त बोर्ड से कम से कम 50% कुल अंकों के साथ 10वीं (मैट्रिक) पास।' },
      ref: { en: '02/2024 advertisement, eligibility', hi: '02/2024 का विज्ञापन, पात्रता' },
      url: advt,
    },
    {
      label: { en: 'Age (02/2024 batch)', hi: 'आयु (02/2024 बैच)' },
      value: { en: 'Unmarried men and women born between 01 Nov 2003 and 30 Apr 2007 (both included). Each batch sets its own dates.', hi: '01 नवंबर 2003 से 30 अप्रैल 2007 (दोनों शामिल) के बीच जन्मे अविवाहित पुरुष और महिला। हर बैच अपनी तारीख़ें तय करता है।' },
      ref: { en: '02/2024 advertisement, eligibility', hi: '02/2024 का विज्ञापन, पात्रता' },
      url: advt,
    },
    {
      label: { en: 'Physical fitness test (02/2024)', hi: 'शारीरिक दक्षता परीक्षा (02/2024)' },
      value: { en: 'Men: 1.6 km run in 6 min 30 sec, 20 squats (uthak baithak), 15 push-ups, 15 bent-knee sit-ups. Women: 1.6 km run in 8 min 15 sec. Minimum height 157 cm for men and women.', hi: 'पुरुष: 1.6 किमी दौड़ 6 मिनट 30 सेकंड में, 20 उठक-बैठक, 15 पुश-अप, 15 घुटने मोड़कर सिट-अप। महिला: 1.6 किमी दौड़ 8 मिनट 15 सेकंड में। पुरुष और महिला दोनों के लिए न्यूनतम लंबाई 157 सेमी।' },
      ref: { en: '02/2024 advertisement, PFT', hi: '02/2024 का विज्ञापन, PFT' },
      url: advt,
    },
  ],
  pay: [
    {
      label: { en: 'Agniveer package (02/2024)', hi: 'अग्निवीर पैकेज (02/2024)' },
      value: { en: 'Rs. 30,000 a month in the first year, rising each year to Rs. 40,000 in the fourth year, plus allowances. A Seva Nidhi lump sum at the end of four years; no gratuity or pension.', hi: 'पहले वर्ष ₹30,000 प्रति माह, हर वर्ष बढ़कर चौथे वर्ष ₹40,000, साथ में भत्ते। चार वर्ष पूरे होने पर सेवा निधि की एकमुश्त राशि; ग्रेच्युटी या पेंशन नहीं।' },
      ref: { en: '02/2024 advertisement, pay and Seva Nidhi table', hi: '02/2024 का विज्ञापन, वेतन और सेवा निधि तालिका' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions each section has: the advertisement gives only the total (50).',
      'Any newer notice: the Navy recruitment sites (joinindiannavy.gov.in and agniveernavy.cdac.in) could not be read here, so the pattern, education and age rules may have changed after 2024.',
      'The push-up and sit-up counts for women.',
    ],
    hi: [
      'हर भाग में कितने प्रश्न होते हैं: विज्ञापन में केवल कुल संख्या (50) दी है।',
      'कोई नई सूचना: नौसेना की भर्ती वेबसाइटें (joinindiannavy.gov.in और agniveernavy.cdac.in) यहाँ नहीं पढ़ी जा सकीं, इसलिए 2024 के बाद पैटर्न, शिक्षा और आयु के नियम बदल सकते हैं।',
      'महिलाओं के लिए पुश-अप और सिट-अप की संख्या।',
    ],
  },
  intro: {
    en: [
      'Agniveer (MR) is an Indian Navy entry for sailors under the Agnipath scheme, for class 10 pass candidates. In the 02/2024 advertisement, the first stage was an online test (INET) of 50 questions in 30 minutes.',
      'The INET has two sections, Science and Mathematics, and General Awareness, at class 10 level, with 0.25 of a mark cut for each wrong answer. Those shortlisted go on to a physical fitness test and a medical.',
    ],
    hi: [
      'अग्निवीर (MR) अग्निपथ योजना के तहत भारतीय नौसेना में नाविकों की भर्ती है, 10वीं पास उम्मीदवारों के लिए। 02/2024 के विज्ञापन में पहला चरण 30 मिनट में 50 प्रश्नों की ऑनलाइन परीक्षा (INET) थी।',
      'INET में दो भाग हैं, विज्ञान और गणित, और सामान्य जागरूकता, कक्षा 10 के स्तर पर, और हर गलत उत्तर पर 0.25 अंक कटता है। छँटनी में चुने गए उम्मीदवार शारीरिक दक्षता परीक्षा और मेडिकल तक जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'The INET is class 10 level, so the maths, science and general awareness sets on this site fit it well.',
      'With 50 questions in 30 minutes, you have 36 seconds a question: practise with a timer.',
      'Each section must be passed, so give General Awareness regular time, not just maths and science.',
      'Train for the 1.6 km run along with squats, push-ups and sit-ups.',
    ],
    hi: [
      'INET कक्षा 10 के स्तर की है, इसलिए इस साइट के गणित, विज्ञान और सामान्य जागरूकता सेट इसके लिए ठीक हैं।',
      '30 मिनट में 50 प्रश्न, यानी 36 सेकंड प्रति प्रश्न: टाइमर लगाकर अभ्यास करें।',
      'हर भाग में पास होना ज़रूरी है, इसलिए गणित और विज्ञान के साथ सामान्य जागरूकता को भी रोज़ समय दें।',
      '1.6 किमी दौड़ के साथ उठक-बैठक, पुश-अप और सिट-अप का अभ्यास करें।',
    ],
  },
};
