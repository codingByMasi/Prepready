// Exam pack: Indian Air Force Agniveervayu online test (Phase I), from the Intake 01/2027 advertisement.
const advt = 'https://meghalaya.gov.in/sites/default/files/announcement/Advt_Agniveervayu_01_of_27.pdf';
const intake2 = 'https://kalahandi.odisha.gov.in/sites/default/files/2026-06/Intake%2002%202027-1.pdf_2.pdf';

export default {
  id: 'agniveervayu',
  country: 'in',
  group: 'defence',
  name: { en: 'Air Force Agniveervayu', hi: 'वायु सेना अग्निवीरवायु' },
  fullName: { en: 'Indian Air Force Agniveervayu online test, Phase I (science subjects paper: 60 minutes)', hi: 'भारतीय वायु सेना अग्निवीरवायु ऑनलाइन परीक्षा, चरण I (विज्ञान विषय प्रश्नपत्र: 60 मिनट)' },
  // The advertisement does not give the number of questions in each subject, so there is no mock test.
  patternConfirmed: false,
  minutes: 60,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  sections: [
    { subject: 'english', name: { en: 'English (in both papers)', hi: 'अंग्रेज़ी (दोनों प्रश्नपत्रों में)' }, questions: null },
    { subject: 'science', name: { en: 'Physics (science paper)', hi: 'भौतिकी (विज्ञान प्रश्नपत्र)' }, questions: null },
    { subject: 'maths', name: { en: 'Mathematics (science paper)', hi: 'गणित (विज्ञान प्रश्नपत्र)' }, questions: null },
    { subject: 'reasoning', bank: ['reasoning', 'awareness'], name: { en: 'Reasoning and General Awareness (other than science paper)', hi: 'रीज़निंग और सामान्य जागरूकता (विज्ञान के अलावा वाला प्रश्नपत्र)' }, questions: null },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'Indian Air Force, Agniveervayu Intake 01/2027 advertisement (copy on meghalaya.gov.in)', url: advt },
  official: { name: { en: 'Indian Air Force recruitment portal, iafrecruitment.edcil.co.in', hi: 'भारतीय वायु सेना भर्ती पोर्टल, iafrecruitment.edcil.co.in' }, url: 'https://iafrecruitment.edcil.co.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Online test (Intake 01/2027)', hi: 'ऑनलाइन परीक्षा (इनटेक 01/2027)' },
      value: { en: 'Science subjects: Physics, Mathematics and English, 60 minutes. Other than science: English and Reasoning and General Awareness (RAGA), 45 minutes. Both: Physics, Mathematics, English and RAGA, 85 minutes. +1 for a right answer, 0 for a blank, −0.25 for a wrong answer. All papers follow the 10+2 CBSE syllabus. Each paper must be passed on its own.', hi: 'विज्ञान विषय: भौतिकी, गणित और अंग्रेज़ी, 60 मिनट। विज्ञान के अलावा: अंग्रेज़ी और रीज़निंग व सामान्य जागरूकता (RAGA), 45 मिनट। दोनों: भौतिकी, गणित, अंग्रेज़ी और RAGA, 85 मिनट। सही उत्तर पर +1, खाली पर 0, गलत पर −0.25। सभी प्रश्नपत्र 10+2 CBSE पाठ्यक्रम पर हैं। हर प्रश्नपत्र अलग से पास करना होता है।' },
      ref: { en: 'Intake 01/2027 advertisement, paras 26 and 28', hi: 'इनटेक 01/2027 का विज्ञापन, पैरा 26 और 28' },
      url: advt,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'Science: 10+2 with Maths, Physics and English, 50% in aggregate and 50% in English, or a 3-year engineering diploma or a 2-year vocational course with Physics and Maths. Other than science: 10+2 in any stream, 50% in aggregate and 50% in English, or a 2-year vocational course.', hi: 'विज्ञान: गणित, भौतिकी और अंग्रेज़ी के साथ 10+2, कुल 50% और अंग्रेज़ी में 50%, या 3 वर्ष का इंजीनियरिंग डिप्लोमा, या भौतिकी और गणित के साथ 2 वर्ष का व्यावसायिक कोर्स। विज्ञान के अलावा: किसी भी स्ट्रीम में 10+2, कुल 50% और अंग्रेज़ी में 50%, या 2 वर्ष का व्यावसायिक कोर्स।' },
      ref: { en: 'Intake 01/2027 advertisement, education paragraph', hi: 'इनटेक 01/2027 का विज्ञापन, शिक्षा वाला पैरा' },
      url: advt,
    },
    {
      label: { en: 'Age (Intake 01/2027)', hi: 'आयु (इनटेक 01/2027)' },
      value: { en: 'Unmarried men and women born between 01 January 2006 and 01 July 2009 (both included). Not over 21 years on the enrolment date.', hi: '01 जनवरी 2006 से 01 जुलाई 2009 (दोनों शामिल) के बीच जन्मे अविवाहित पुरुष और महिला। नामांकन की तारीख़ पर आयु 21 वर्ष से ज़्यादा नहीं।' },
      ref: { en: 'Intake 01/2027 advertisement, age paragraph', hi: 'इनटेक 01/2027 का विज्ञापन, आयु वाला पैरा' },
      url: advt,
    },
    {
      label: { en: 'Physical fitness test', hi: 'शारीरिक दक्षता परीक्षा' },
      value: { en: '1.6 km run in 7 minutes (men) or 8 minutes (women). Then men: 10 push-ups in 1 minute, 10 sit-ups in 1 minute, 20 squats in 1 minute. Women: 10 sit-ups in 1 min 30 sec, 15 squats in 1 minute.', hi: '1.6 किमी दौड़ 7 मिनट (पुरुष) या 8 मिनट (महिला) में। फिर पुरुष: 1 मिनट में 10 पुश-अप, 1 मिनट में 10 सिट-अप, 1 मिनट में 20 स्क्वाट। महिला: 1 मिनट 30 सेकंड में 10 सिट-अप, 1 मिनट में 15 स्क्वाट।' },
      ref: { en: 'Intake 01/2027 advertisement, PFT paragraph', hi: 'इनटेक 01/2027 का विज्ञापन, PFT वाला पैरा' },
      url: advt,
    },
    {
      label: { en: 'Height', hi: 'लंबाई' },
      value: { en: 'At least 152 cm for men and women. Women from the North East or hilly Uttarakhand: 147 cm; Lakshadweep: 150 cm.', hi: 'पुरुष और महिला दोनों के लिए कम से कम 152 सेमी। पूर्वोत्तर या पहाड़ी उत्तराखंड की महिलाएँ: 147 सेमी; लक्षद्वीप: 150 सेमी।' },
      ref: { en: 'Intake 01/2027 advertisement, para 9.1', hi: 'इनटेक 01/2027 का विज्ञापन, पैरा 9.1' },
      url: advt,
    },
    {
      label: { en: 'Dates', hi: 'तारीख़ें' },
      value: { en: 'Intake 01/2027: registration 12 Jan to 01 Feb 2026, online test 30 or 31 March 2026. Intake 02/2027: registration 06 to 26 July 2026, online test 22 to 23 September 2026.', hi: 'इनटेक 01/2027: पंजीकरण 12 जनवरी से 01 फ़रवरी 2026, ऑनलाइन परीक्षा 30 या 31 मार्च 2026। इनटेक 02/2027: पंजीकरण 06 से 26 जुलाई 2026, ऑनलाइन परीक्षा 22 से 23 सितंबर 2026।' },
      ref: { en: 'Intake 01/2027 advertisement; Intake 02/2027 notice (copy on kalahandi.odisha.gov.in)', hi: 'इनटेक 01/2027 का विज्ञापन; इनटेक 02/2027 की सूचना (kalahandi.odisha.gov.in पर प्रति)' },
      url: intake2,
    },
  ],
  pay: [
    {
      label: { en: 'Agniveervayu package', hi: 'अग्निवीरवायु पैकेज' },
      value: { en: 'Rs. 30,000 a month in the first year, rising each year to about Rs. 40,000 in the fourth year; about 70% paid in hand and the rest to the Seva Nidhi fund. About Rs. 10.04 lakh Seva Nidhi on exit (without interest).', hi: 'पहले वर्ष ₹30,000 प्रति माह, हर वर्ष बढ़कर चौथे वर्ष लगभग ₹40,000; लगभग 70% हाथ में और बाक़ी सेवा निधि कोष में। सेवा समाप्ति पर लगभग ₹10.04 लाख सेवा निधि (ब्याज के बिना)।' },
      ref: { en: 'Intake 01/2027 advertisement, pay paragraph', hi: 'इनटेक 01/2027 का विज्ञापन, वेतन वाला पैरा' },
      url: advt,
    },
    {
      label: { en: 'Length of service', hi: 'सेवा अवधि' },
      value: { en: 'Four years. Up to 25% of each batch may be selected for the regular cadre.', hi: 'चार वर्ष। हर बैच के 25% तक को नियमित कैडर के लिए चुना जा सकता है।' },
      ref: { en: 'Intake 01/2027 advertisement', hi: 'इनटेक 01/2027 का विज्ञापन' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions each subject has: the Intake 01/2027 advertisement (para 26) gives subjects, time and marking, but not the number of questions.',
      'The Air Force recruitment portals (agnipathvayu.cdac.in and iafrecruitment.edcil.co.in) could not be read here, so we used copies of the official advertisements on state government websites.',
    ],
    hi: [
      'हर विषय में कितने प्रश्न होते हैं: इनटेक 01/2027 के विज्ञापन (पैरा 26) में विषय, समय और अंक देने का तरीक़ा दिया है, पर प्रश्नों की संख्या नहीं।',
      'वायु सेना के भर्ती पोर्टल (agnipathvayu.cdac.in और iafrecruitment.edcil.co.in) यहाँ नहीं पढ़े जा सके, इसलिए हमने राज्य सरकार की वेबसाइटों पर रखी आधिकारिक विज्ञापन की प्रतियाँ इस्तेमाल कीं।',
    ],
  },
  intro: {
    en: [
      'Agniveervayu is the Indian Air Force entry for airmen under the Agnipath scheme, for four years of service. Unmarried men and women with 10+2 (or a diploma or vocational course) can apply.',
      'Phase I is an online test. Science candidates take Physics, Mathematics and English in 60 minutes; other candidates take English and Reasoning and General Awareness in 45 minutes. A right answer gets 1 mark and a wrong one costs 0.25.',
    ],
    hi: [
      'अग्निवीरवायु अग्निपथ योजना के तहत भारतीय वायु सेना में वायुसैनिक की भर्ती है, चार वर्ष की सेवा के लिए। 10+2 (या डिप्लोमा या व्यावसायिक कोर्स) वाले अविवाहित पुरुष और महिला आवेदन कर सकते हैं।',
      'चरण I एक ऑनलाइन परीक्षा है। विज्ञान वाले उम्मीदवार 60 मिनट में भौतिकी, गणित और अंग्रेज़ी देते हैं; दूसरे उम्मीदवार 45 मिनट में अंग्रेज़ी और रीज़निंग व सामान्य जागरूकता देते हैं। सही उत्तर पर 1 अंक मिलता है और गलत पर 0.25 कटता है।',
    ],
  },
  prepTips: {
    en: [
      'The test follows the 10+2 CBSE syllabus: study class 11 and 12 topics from your books, and use the class 10 sets here to make the basics fast.',
      'English is in both papers: practise grammar, vocabulary and comprehension every day.',
      'For the other than science paper, use the reasoning and general awareness sets here.',
      'Train for the 1.6 km run (7 minutes for men, 8 minutes for women) along with push-ups, sit-ups and squats.',
    ],
    hi: [
      'परीक्षा 10+2 CBSE पाठ्यक्रम पर है: कक्षा 11 और 12 के विषय किताबों से पढ़ें, और बुनियाद पक्की करने के लिए यहाँ के कक्षा 10 के सेट करें।',
      'अंग्रेज़ी दोनों प्रश्नपत्रों में है: रोज़ व्याकरण, शब्दावली और बोध का अभ्यास करें।',
      'विज्ञान के अलावा वाले प्रश्नपत्र के लिए यहाँ के रीज़निंग और सामान्य जागरूकता सेट करें।',
      '1.6 किमी दौड़ (पुरुष 7 मिनट, महिला 8 मिनट) के साथ पुश-अप, सिट-अप और स्क्वाट का अभ्यास करें।',
    ],
  },
};
