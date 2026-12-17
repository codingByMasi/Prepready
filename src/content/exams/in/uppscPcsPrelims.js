// Exam pack: UPPSC Combined State / Upper Subordinate Services (Preliminary) Exam 2026, from the answer-key notice of 12-12-2026 (guide only).
const site = 'https://uppsc.up.nic.in/';

export default {
  id: 'uppsc-pcs-prelims',
  country: 'in',
  group: 'state',
  state: 'uttar-pradesh',
  name: { en: 'UPPSC PCS Prelims', hi: 'UPPSC PCS प्रारम्भिक' },
  fullName: {
    en: 'Uttar Pradesh Public Service Commission, Combined State / Upper Subordinate Services (Preliminary) Examination 2026',
    hi: 'उत्तर प्रदेश लोक सेवा आयोग, सम्मिलित राज्य/प्रवर अधीनस्थ सेवा (प्रारम्भिक) परीक्षा 2026',
  },
  // The notice we could read gives the question numbers of each paper, but not marks, time or negative marking, so there is no mock test.
  patternConfirmed: false,
  mock: false,
  minutes: null,
  marksPerQuestion: null,
  negative: { value: null, label: { en: 'not confirmed', hi: 'पुष्टि नहीं' } },
  // General Studies I is shown here. General Studies II is described in the facts.
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Studies I', hi: 'सामान्य अध्ययन प्रथम' }, questions: 150 },
  ],
  setsFrom: ['up-police-constable', 'ssc-gd', 'rrb-ntpc'],
  source: { name: 'UPPSC, notice no. 01/65/अति-5/2026-2027 of 12-12-2026 on the answer key for Advt. No. A-1/E-1/2026 (notice board, uppsc.up.nic.in)', url: site },
  official: { name: { en: 'Uttar Pradesh Public Service Commission, Prayagraj, uppsc.up.nic.in', hi: 'उत्तर प्रदेश लोक सेवा आयोग, प्रयागराज, uppsc.up.nic.in' }, url: site },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Prelims 2026 held', hi: 'प्रारम्भिक परीक्षा 2026 हुई' },
      value: {
        en: 'The objective-type preliminary exam 2026 (Advt. No. A-1/E-1/2026) was held on 06-12-2026 in two sessions.',
        hi: 'वस्तुनिष्ठ प्रकार की प्रारम्भिक परीक्षा 2026 (विज्ञापन संख्या A-1/E-1/2026) 06-12-2026 को दो सत्रों में हुई।',
      },
      ref: { en: 'Answer-key notice of 12-12-2026, on the notice board', hi: '12-12-2026 की उत्तर कुंजी सूचना, सूचना पट पर' },
      url: site,
    },
    {
      label: { en: 'Two papers', hi: 'दो प्रश्न पत्र' },
      value: {
        en: 'General Studies I has questions 1 to 150. General Studies II has questions 1 to 100.',
        hi: 'सामान्य अध्ययन प्रथम में प्रश्न 1 से 150 तक हैं। सामान्य अध्ययन द्वितीय में प्रश्न 1 से 100 तक हैं।',
      },
      ref: { en: 'Answer-key notice of 12-12-2026', hi: '12-12-2026 की उत्तर कुंजी सूचना' },
      url: site,
    },
    {
      label: { en: 'Answer key objections', hi: 'उत्तर कुंजी पर आपत्ति' },
      value: {
        en: 'The answer keys are on the UPPSC website until 19-12-2026. Objections go by post or at the counter, until 5:00 PM on 19-12-2026, to the Controller of Examination, Atigopan-5 section.',
        hi: 'उत्तर कुंजियाँ 19-12-2026 तक UPPSC की वेबसाइट पर हैं। आपत्तियाँ डाक से या काउंटर पर 19-12-2026 शाम 5:00 बजे तक परीक्षा नियंत्रक, अतिगोपन-5 अनुभाग को भेजी जा सकती हैं।',
      },
      ref: { en: 'Answer-key notice of 12-12-2026', hi: '12-12-2026 की उत्तर कुंजी सूचना' },
      url: site,
    },
  ],
  notConfirmed: {
    en: [
      'Marks for each question, the time for each paper, and whether a wrong answer loses marks: the notice we read does not say.',
      'Whether General Studies II is only qualifying, and its pass mark.',
      'Age, education and the number of posts: the 2026 advertisement (A-1/E-1/2026) could not be opened on the UPPSC website.',
      'The notice opens only from the notice board on uppsc.up.nic.in, so the links here go to the home page.',
    ],
    hi: [
      'हर प्रश्न के अंक, हर प्रश्न पत्र का समय, और गलत उत्तर पर अंक कटते हैं या नहीं: हमारी पढ़ी गई सूचना में यह नहीं है।',
      'सामान्य अध्ययन द्वितीय केवल अर्हक है या नहीं, और उसके पास होने के अंक।',
      'आयु, शिक्षा और पदों की संख्या: 2026 का विज्ञापन (A-1/E-1/2026) UPPSC की वेबसाइट पर नहीं खुल सका।',
      'सूचना केवल uppsc.up.nic.in के सूचना पट से खुलती है, इसलिए यहाँ के लिंक मुख्य पेज पर जाते हैं।',
    ],
  },
  intro: {
    en: [
      'The UPPSC Combined State / Upper Subordinate Services exam (often called UP PCS) is run by the Uttar Pradesh Public Service Commission, Prayagraj. The preliminary exam is objective type.',
      'The 2026 prelims was held on 06-12-2026 in two sessions: General Studies I with 150 questions and General Studies II with 100 questions. Answer-key objections close at 5:00 PM on 19-12-2026 (notice of 12-12-2026).',
    ],
    hi: [
      'UPPSC की सम्मिलित राज्य/प्रवर अधीनस्थ सेवा परीक्षा (जिसे अक्सर UP PCS कहते हैं) उत्तर प्रदेश लोक सेवा आयोग, प्रयागराज कराता है। प्रारम्भिक परीक्षा वस्तुनिष्ठ प्रकार की होती है।',
      '2026 की प्रारम्भिक परीक्षा 06-12-2026 को दो सत्रों में हुई: 150 प्रश्नों का सामान्य अध्ययन प्रथम और 100 प्रश्नों का सामान्य अध्ययन द्वितीय। उत्तर कुंजी पर आपत्ति 19-12-2026 शाम 5:00 बजे तक (12-12-2026 की सूचना)।',
    ],
  },
  prepTips: {
    en: [
      'If you took the 2026 prelims, check your answers against the answer keys on uppsc.up.nic.in before 19-12-2026.',
      'Learn Uttar Pradesh facts with the UP GK sets on this site.',
      'General Studies I has 150 questions, so build speed with timed general awareness and science sets.',
      'Read the full advertisement on uppsc.up.nic.in for age, education and the marking rules before you apply next time.',
    ],
    hi: [
      'अगर आपने 2026 की प्रारम्भिक परीक्षा दी है, तो 19-12-2026 से पहले uppsc.up.nic.in पर उत्तर कुंजी से अपने उत्तर मिलाएँ।',
      'इस साइट के UP GK सेट से उत्तर प्रदेश के तथ्य याद करें।',
      'सामान्य अध्ययन प्रथम में 150 प्रश्न हैं, इसलिए समय बाँधकर सामान्य जागरूकता और विज्ञान के सेट से गति बढ़ाएँ।',
      'अगली बार आवेदन से पहले आयु, शिक्षा और अंकन के नियमों के लिए uppsc.up.nic.in पर पूरा विज्ञापन पढ़ें।',
    ],
  },
};
