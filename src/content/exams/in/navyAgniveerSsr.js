// Exam pack: Indian Navy Agniveer (SSR) online test (INET), from the 02/2024 batch advertisement, the newest official one we could read.
const advt = 'https://cbcindia.gov.in/cbc/public/uploads/client-request/English-10701-11-0001-2425-663336fed9a35-1714632446-creatives.pdf';

export default {
  id: 'navy-agniveer-ssr',
  country: 'in',
  group: 'defence',
  name: { en: 'Navy Agniveer SSR', hi: 'नौसेना अग्निवीर SSR' },
  fullName: { en: 'Indian Navy Agniveer (Senior Secondary Recruit), online test INET', hi: 'भारतीय नौसेना अग्निवीर (सीनियर सेकेंडरी रिक्रूट), ऑनलाइन परीक्षा INET' },
  // The advertisement does not give the number of questions in each section, and it is from 2024, so there is no mock test.
  patternConfirmed: false,
  minutes: 60,
  marksPerQuestion: 1,
  totalQuestions: 100,
  totalMarks: 100,
  negative: { value: 0.25, label: { en: '−0.25 mark (02/2024 advertisement)', hi: '−0.25 अंक (02/2024 का विज्ञापन)' } },
  sections: [
    { subject: 'english', name: { en: 'English', hi: 'अंग्रेज़ी' }, questions: null },
    { subject: 'science', name: { en: 'Science', hi: 'विज्ञान' }, questions: null },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: null },
    { subject: 'awareness', name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: null },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'Indian Navy, Agniveer (SSR) 02/2024 batch advertisement, published by the Central Bureau of Communication (cbcindia.gov.in)', url: advt },
  official: { name: { en: 'Indian Navy, joinindiannavy.gov.in', hi: 'भारतीय नौसेना, joinindiannavy.gov.in' }, url: 'https://www.joinindiannavy.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'INET (02/2024 batch)', hi: 'INET (02/2024 बैच)' },
      value: { en: '100 multiple choice questions, 1 mark each, in Hindi and English, in four sections: English, Science, Mathematics and General Awareness. 10+2 level, one hour. One fourth (0.25) of a mark is cut for a wrong answer. Each section and the total must be passed.', hi: '100 बहुविकल्पीय प्रश्न, हर एक 1 अंक का, हिंदी और अंग्रेज़ी में, चार भागों में: अंग्रेज़ी, विज्ञान, गणित और सामान्य जागरूकता। 10+2 स्तर, एक घंटा। गलत उत्तर पर एक-चौथाई (0.25) अंक कटता है। हर भाग और कुल अंक दोनों में पास होना ज़रूरी है।' },
      ref: { en: '02/2024 advertisement, Stage I (INET)', hi: '02/2024 का विज्ञापन, चरण I (INET)' },
      url: advt,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'Stage I: INET for shortlisting. Stage II: physical fitness test, written exam and recruitment medical.', hi: 'चरण I: छँटनी के लिए INET। चरण II: शारीरिक दक्षता परीक्षा, लिखित परीक्षा और भर्ती मेडिकल।' },
      ref: { en: '02/2024 advertisement, selection process', hi: '02/2024 का विज्ञापन, चयन प्रक्रिया' },
      url: advt,
    },
    {
      label: { en: 'Education (02/2024)', hi: 'शिक्षा (02/2024)' },
      value: { en: '10+2 with Maths and Physics, 50% in aggregate; or a 3-year engineering diploma with 50%; or a 2-year vocational course with Physics and Maths, 50%.', hi: 'गणित और भौतिकी के साथ 10+2, कुल 50%; या 50% के साथ 3 वर्ष का इंजीनियरिंग डिप्लोमा; या भौतिकी और गणित के साथ 2 वर्ष का व्यावसायिक कोर्स, 50%।' },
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
      value: { en: 'Rs. 30,000 a month with a fixed yearly increase, plus allowances. 70% paid in hand and 30% to the Seva Nidhi corpus, with an equal share from the Government. Life insurance cover of Rs. 48 lakh during service.', hi: '₹30,000 प्रति माह, हर वर्ष तय बढ़ोतरी के साथ, और भत्ते। 70% हाथ में और 30% सेवा निधि कोष में, उतना ही सरकार भी जमा करती है। सेवा के दौरान ₹48 लाख का जीवन बीमा।' },
      ref: { en: '02/2024 advertisement, pay and benefits', hi: '02/2024 का विज्ञापन, वेतन और लाभ' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions each section has: the advertisement gives only the total (100).',
      'Any newer notice: the Navy recruitment sites (joinindiannavy.gov.in and agniveernavy.cdac.in) could not be read here, so the pattern, education and age rules may have changed after 2024.',
      'The push-up and sit-up counts for women.',
    ],
    hi: [
      'हर भाग में कितने प्रश्न होते हैं: विज्ञापन में केवल कुल संख्या (100) दी है।',
      'कोई नई सूचना: नौसेना की भर्ती वेबसाइटें (joinindiannavy.gov.in और agniveernavy.cdac.in) यहाँ नहीं पढ़ी जा सकीं, इसलिए 2024 के बाद पैटर्न, शिक्षा और आयु के नियम बदल सकते हैं।',
      'महिलाओं के लिए पुश-अप और सिट-अप की संख्या।',
    ],
  },
  intro: {
    en: [
      'Agniveer (SSR) is an Indian Navy entry for sailors under the Agnipath scheme, for 10+2 candidates with Maths and Physics. In the 02/2024 advertisement, the first stage was an online test (INET) of 100 questions in one hour.',
      'The INET has four sections: English, Science, Mathematics and General Awareness, at 10+2 level, with 0.25 of a mark cut for each wrong answer. Those shortlisted go on to a physical fitness test, a written exam and a medical.',
    ],
    hi: [
      'अग्निवीर (SSR) अग्निपथ योजना के तहत भारतीय नौसेना में नाविकों की भर्ती है, गणित और भौतिकी के साथ 10+2 पास उम्मीदवारों के लिए। 02/2024 के विज्ञापन में पहला चरण एक घंटे में 100 प्रश्नों की ऑनलाइन परीक्षा (INET) थी।',
      'INET में चार भाग हैं: अंग्रेज़ी, विज्ञान, गणित और सामान्य जागरूकता, 10+2 स्तर पर, और हर गलत उत्तर पर 0.25 अंक कटता है। छँटनी में चुने गए उम्मीदवार शारीरिक दक्षता परीक्षा, लिखित परीक्षा और मेडिकल तक जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'The INET is 10+2 level: use the class 10 sets here for speed, and study class 11 and 12 Maths and Physics from your books.',
      'With 100 questions in 60 minutes, you have about 36 seconds a question: practise with a timer.',
      'Each section must be passed, so do not leave English or General Awareness for the end.',
      'Train for the 1.6 km run along with squats, push-ups and sit-ups.',
    ],
    hi: [
      'INET 10+2 स्तर की है: रफ़्तार के लिए यहाँ के कक्षा 10 के सेट करें और कक्षा 11 और 12 का गणित और भौतिकी किताबों से पढ़ें।',
      '60 मिनट में 100 प्रश्न, यानी लगभग 36 सेकंड प्रति प्रश्न: टाइमर लगाकर अभ्यास करें।',
      'हर भाग में पास होना ज़रूरी है, इसलिए अंग्रेज़ी या सामान्य जागरूकता को आख़िर के लिए न छोड़ें।',
      '1.6 किमी दौड़ के साथ उठक-बैठक, पुश-अप और सिट-अप का अभ्यास करें।',
    ],
  },
};
