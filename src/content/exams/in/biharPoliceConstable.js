// Exam pack: Bihar Police Constable written exam by CSBC, from the Advt. No. 01/2025 notice (guide only).
const advt = 'https://csbc.bihar.gov.in/Advt/Advt-01-2025-Constables.pdf';
const sbAdvt = 'https://csbc.bihar.gov.in/Advt/Advt-01-2026-Special%20Branch%20Constable.pdf';

export default {
  id: 'bihar-police-constable',
  country: 'in',
  group: 'state',
  state: 'bihar',
  name: { en: 'Bihar Police Constable', hi: 'बिहार पुलिस सिपाही' },
  fullName: { en: 'Bihar Police and Bihar Special Armed Police Constable, written exam by CSBC', hi: 'बिहार पुलिस एवं बिहार विशेष सशस्त्र पुलिस सिपाही, केन्द्रीय चयन पर्षद (सिपाही भर्ती) की लिखित परीक्षा' },
  // The notice gives no question count per subject and says nothing about negative marking, so there is no mock test.
  patternConfirmed: false,
  minutes: 120,
  marksPerQuestion: 1,
  totalQuestions: 100,
  totalMarks: 100,
  negative: { value: null, label: { en: 'negative marking not stated in the notice', hi: 'विज्ञापन में नेगेटिव मार्किंग का उल्लेख नहीं' } },
  sections: [
    { subject: 'hindi', name: { en: 'Hindi', hi: 'हिंदी' }, questions: null },
    { subject: 'english', name: { en: 'English', hi: 'अंग्रेज़ी' }, questions: null },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: null },
    { subject: 'awareness', name: { en: 'Social Science', hi: 'सामाजिक विज्ञान' }, questions: null },
    { subject: 'science', name: { en: 'Science', hi: 'विज्ञान' }, questions: null },
    { subject: 'awareness', name: { en: 'General Knowledge and Current Affairs', hi: 'सामान्य ज्ञान एवं समसामयिक विषय' }, questions: null },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'CSBC Bihar, Constable Advt. No. 01/2025 (19,838 posts), clause 5', url: advt },
  official: { name: { en: 'Central Selection Board of Constable, Bihar, csbc.bihar.gov.in', hi: 'केन्द्रीय चयन पर्षद (सिपाही भर्ती), बिहार, csbc.bihar.gov.in' }, url: 'https://csbc.bihar.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam (2025 notice)', hi: 'लिखित परीक्षा (2025 का विज्ञापन)' },
      value: { en: 'One OMR paper of 100 questions, 1 mark each, in 2 hours, at Class 10 (Matric) level. Below 30% marks means no physical test. Written marks do not count in the final merit.', hi: '2 घंटे में 100 प्रश्नों का एक OMR पत्र, हर प्रश्न 1 अंक का, कक्षा 10 (मैट्रिक) स्तर का। 30% से कम अंक पर शारीरिक दक्षता परीक्षा के लिए नहीं बुलाया जाता। लिखित अंक अंतिम मेधा में नहीं जुड़ते।' },
      ref: { en: 'Advt. 01/2025, clause 5(a)', hi: 'विज्ञापन 01/2025, कंडिका 5(क)' },
      url: advt,
    },
    {
      label: { en: 'Posts (2025 notice)', hi: 'पद (2025 का विज्ञापन)' },
      value: { en: '19,838 constable posts in Bihar Police and Bihar Special Armed Police. Each new notice sets its own number.', hi: 'बिहार पुलिस और बिहार विशेष सशस्त्र पुलिस में सिपाही के 19,838 पद। हर नया विज्ञापन अपनी संख्या तय करता है।' },
      ref: { en: 'Advt. 01/2025, clause 2', hi: 'विज्ञापन 01/2025, कंडिका 2' },
      url: advt,
    },
    {
      label: { en: 'Education and age (2025 notice)', hi: 'शिक्षा और आयु (2025 का विज्ञापन)' },
      value: { en: 'Intermediate (10+2) or equal. Minimum age 18. Maximum age: unreserved 25, backward and extremely backward class men 27 and women 28, SC, ST and transgender 30. Check the counting dates in the notice.', hi: 'इंटरमीडिएट (10+2) या समकक्ष। न्यूनतम आयु 18 वर्ष। अधिकतम आयु: अनारक्षित 25, पिछड़ा और अत्यंत पिछड़ा वर्ग के पुरुष 27 और महिला 28, अनुसूचित जाति, जनजाति और ट्रांसजेंडर 30 वर्ष। आयु गिनने की तारीख़ें विज्ञापन में देखें।' },
      ref: { en: 'Advt. 01/2025, clause 4', hi: 'विज्ञापन 01/2025, कंडिका 4' },
      url: advt,
    },
    {
      label: { en: 'Physical test (2025 notice)', hi: 'शारीरिक दक्षता परीक्षा (2025 का विज्ञापन)' },
      value: { en: '100 marks: race 50, high jump 25, shot put 25. Men run 1.6 km (over 6 minutes fails), women 1 km (over 5 minutes fails). The final merit list is made from the physical test marks.', hi: '100 अंक: दौड़ 50, ऊँची कूद 25, गोला फेंक 25। पुरुष 1.6 किमी दौड़ते हैं (6 मिनट से ज़्यादा पर असफल), महिला 1 किमी (5 मिनट से ज़्यादा पर असफल)। अंतिम मेधा सूची शारीरिक दक्षता परीक्षा के अंकों से बनती है।' },
      ref: { en: 'Advt. 01/2025, clause 5(b)', hi: 'विज्ञापन 01/2025, कंडिका 5(ख)' },
      url: advt,
    },
    {
      label: { en: 'Height and chest (2025 notice)', hi: 'लंबाई और सीना (2025 का विज्ञापन)' },
      value: { en: 'Men: 165 cm (unreserved), 160 cm (extremely backward class, SC, ST). Women: 155 cm and at least 48 kg. Men\'s chest 81/86 cm, or 79/84 cm for SC and ST.', hi: 'पुरुष: 165 सेमी (अनारक्षित), 160 सेमी (अत्यंत पिछड़ा वर्ग, अनुसूचित जाति, जनजाति)। महिला: 155 सेमी और कम से कम 48 किलो। पुरुषों का सीना 81/86 सेमी, अनुसूचित जाति और जनजाति के लिए 79/84 सेमी।' },
      ref: { en: 'Advt. 01/2025, physical standards', hi: 'विज्ञापन 01/2025, शारीरिक मानक' },
      url: advt,
    },
    {
      label: { en: 'Special Branch Constable (separate notice)', hi: 'विशेष शाखा सिपाही (अलग विज्ञापन)' },
      value: { en: 'CSBC Advt. No. 01/2026 is a separate recruitment for 83 Special Branch Constable posts, with its own two-paper written exam. It does not change the 2025 pattern on this page. See the Bihar Police Special Branch Constable guide.', hi: 'CSBC का विज्ञापन संख्या 01/2026 विशेष शाखा सिपाही के 83 पदों की अलग भर्ती है, जिसकी अपनी दो पेपर वाली लिखित परीक्षा है। इससे इस पेज का 2025 का पैटर्न नहीं बदलता। बिहार पुलिस विशेष शाखा सिपाही की गाइड देखें।' },
      ref: { en: 'Advt. 01/2026, page 1', hi: 'विज्ञापन 01/2026, पेज 1' },
      url: sbAdvt,
    },
  ],
  pay: [
    {
      label: { en: 'Constable', hi: 'सिपाही' },
      value: { en: 'Pay Level 3 (₹21,700 to ₹69,100)', hi: 'वेतन स्तर 3 (₹21,700 से ₹69,100)' },
      ref: { en: 'Advt. 01/2025, clause 2', hi: 'विज्ञापन 01/2025, कंडिका 2' },
      url: advt,
    },
  ],
  syllabus: [
    {
      name: { en: 'Written exam (Class 10 level)', hi: 'लिखित परीक्षा (कक्षा 10 स्तर)' },
      topics: {
        en: ['Hindi', 'English', 'Mathematics', 'Social Science (history, geography, civics, economics)', 'Science (physics, chemistry, zoology, botany)', 'General knowledge and current affairs'],
        hi: ['हिंदी', 'अंग्रेज़ी', 'गणित', 'सामाजिक विज्ञान (इतिहास, भूगोल, नागरिक शास्त्र, अर्थशास्त्र)', 'विज्ञान (भौतिकी, रसायन, जंतु विज्ञान, वनस्पति विज्ञान)', 'सामान्य ज्ञान एवं समसामयिक विषय'],
      },
    },
  ],
  syllabusSource: { name: 'CSBC Bihar, Advt. No. 01/2025, clause 5(a)', url: advt },
  notConfirmed: {
    en: [
      'How many questions each subject has: the notice lists the subjects but gives no count for each.',
      'Whether a wrong answer loses marks: the notice says nothing about it.',
      'The notice PDF is written in an old Hindi font. We read it carefully, but check the notice itself before you apply.',
    ],
    hi: [
      'हर विषय में कितने प्रश्न हैं: विज्ञापन में विषय दिए हैं, पर हर विषय की संख्या नहीं।',
      'गलत उत्तर पर अंक कटते हैं या नहीं: विज्ञापन में इसका उल्लेख नहीं है।',
      'विज्ञापन की PDF पुराने हिंदी फ़ॉन्ट में है। हमने ध्यान से पढ़ा है, फिर भी आवेदन से पहले मूल विज्ञापन ज़रूर देखें।',
    ],
  },
  intro: {
    en: [
      'Bihar Police Constable is the exam for constables in Bihar Police and Bihar Special Armed Police. The Central Selection Board of Constable (CSBC), Bihar runs it. Its 2025 notice (Advt. No. 01/2025) was for 19,838 posts.',
      'The written exam has 100 one-mark questions in 2 hours, at Class 10 level, on Hindi, English, maths, social science, science and general knowledge. It is qualifying only: the merit list comes from the physical test.',
    ],
    hi: [
      'बिहार पुलिस सिपाही बिहार पुलिस और बिहार विशेष सशस्त्र पुलिस में सिपाही की भर्ती परीक्षा है। इसे केन्द्रीय चयन पर्षद (सिपाही भर्ती), बिहार (CSBC) कराता है। इसका 2025 का विज्ञापन (संख्या 01/2025) 19,838 पदों के लिए था।',
      'लिखित परीक्षा में 2 घंटे में 1-1 अंक के 100 प्रश्न होते हैं, कक्षा 10 स्तर के, हिंदी, अंग्रेज़ी, गणित, सामाजिक विज्ञान, विज्ञान और सामान्य ज्ञान से। यह केवल अर्हक है: मेधा सूची शारीरिक दक्षता परीक्षा से बनती है।',
    ],
  },
  prepTips: {
    en: [
      'The written exam only needs 30% to qualify, so cover every subject at Class 10 level instead of going deep into one.',
      'Learn Bihar facts (history, rivers, districts, fairs) with the Bihar GK sets, along with national GK.',
      'The merit list comes from the physical test, so train for the race, high jump and shot put from the start.',
    ],
    hi: [
      'लिखित परीक्षा में पास होने के लिए 30% अंक काफ़ी हैं, इसलिए किसी एक विषय में गहराई के बजाय हर विषय कक्षा 10 स्तर तक तैयार करें।',
      'राष्ट्रीय GK के साथ बिहार GK सेट से बिहार के तथ्य (इतिहास, नदियाँ, ज़िले, मेले) याद करें।',
      'मेधा सूची शारीरिक दक्षता परीक्षा से बनती है, इसलिए दौड़, ऊँची कूद और गोला फेंक का अभ्यास शुरू से करें।',
    ],
  },
};
