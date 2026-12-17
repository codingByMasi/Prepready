// Exam pack: Bihar Police Sub-Inspector (BPSSC) preliminary exam, from the Advt. No. 05/2025 notice.
const advt = 'https://bpssc.bihar.gov.in/Notices/Advt.%2005-2025.pdf';

export default {
  id: 'bihar-police-si',
  country: 'in',
  group: 'state',
  state: 'bihar',
  name: { en: 'Bihar Police SI', hi: 'बिहार पुलिस SI' },
  fullName: { en: 'Bihar Police Sub-Inspector, preliminary exam by BPSSC', hi: 'बिहार पुलिस अवर निरीक्षक, बिहार पुलिस अवर सेवा आयोग (BPSSC) की प्रारंभिक परीक्षा' },
  minutes: 120,
  marksPerQuestion: 2,
  negative: { value: 0.2, label: { en: '−0.2 mark', hi: '−0.2 अंक' } },
  sections: [
    { subject: 'awareness', name: { en: 'General Knowledge and Current Affairs', hi: 'सामान्य ज्ञान एवं समसामयिक विषय' }, questions: 100 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  // Three different 100-question general knowledge mocks need a bigger pool than we have now, so the guide shows the pattern without mocks for now.
  mock: false,
  source: { name: 'BPSSC, Police Sub-Inspector Advt. No. 05/2025, clause 5 (exam scheme)', url: advt },
  official: { name: { en: 'Bihar Police Subordinate Services Commission, bpssc.bihar.gov.in', hi: 'बिहार पुलिस अवर सेवा आयोग, bpssc.bihar.gov.in' }, url: 'https://bpssc.bihar.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Posts (2025 notice)', hi: 'पद (2025 का विज्ञापन)' },
      value: { en: '1,799 posts of Police Sub-Inspector in Advt. No. 05/2025. Each new notice sets its own number.', hi: 'विज्ञापन संख्या 05/2025 में पुलिस अवर निरीक्षक के 1,799 पद। हर नया विज्ञापन अपनी संख्या तय करता है।' },
      ref: { en: 'Advt. 05/2025, vacancy table (total row)', hi: 'विज्ञापन 05/2025, रिक्ति तालिका (योग वाली पंक्ति)' },
      url: advt,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'Preliminary written exam, then main written exam, then a physical efficiency test (qualifying only). The final merit list comes from the main exam.', hi: 'प्रारंभिक लिखित परीक्षा, फिर मुख्य लिखित परीक्षा, फिर शारीरिक दक्षता परीक्षा (केवल अर्हक)। अंतिम मेधा सूची मुख्य परीक्षा से बनती है।' },
      ref: { en: 'Advt. 05/2025, clause 5', hi: 'विज्ञापन 05/2025, कंडिका 5' },
      url: advt,
    },
    {
      label: { en: 'Preliminary exam', hi: 'प्रारंभिक परीक्षा' },
      value: { en: 'One paper of 100 questions and 200 marks in 2 hours, on general knowledge and current affairs. A wrong answer loses 0.2 mark. Below 30% marks means no main exam. Candidates are called to the main exam at 20 times the vacancies, category-wise.', hi: '2 घंटे में 100 प्रश्नों और 200 अंकों का एक पत्र, सामान्य ज्ञान एवं समसामयिक विषयों पर। हर गलत उत्तर पर 0.2 अंक कटता है। 30% से कम अंक पाने वाले मुख्य परीक्षा के लिए असफल। मुख्य परीक्षा के लिए हर कोटि में रिक्तियों के 20 गुना अभ्यर्थी बुलाए जाते हैं।' },
      ref: { en: 'Advt. 05/2025, clause 5', hi: 'विज्ञापन 05/2025, कंडिका 5' },
      url: advt,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: 'Paper 1: General Hindi, 100 questions, 200 marks, 2 hours, at least 30% needed, not counted in merit. Paper 2: general studies, general science, civics, Indian history, Indian geography, mathematics and mental ability, 100 questions, 200 marks, 2 hours.', hi: 'पत्र 1: सामान्य हिंदी, 100 प्रश्न, 200 अंक, 2 घंटे, कम से कम 30% ज़रूरी, मेधा में नहीं जुड़ता। पत्र 2: सामान्य अध्ययन, सामान्य विज्ञान, नागरिक शास्त्र, भारतीय इतिहास, भारतीय भूगोल, गणित एवं मानसिक योग्यता, 100 प्रश्न, 200 अंक, 2 घंटे।' },
      ref: { en: 'Advt. 05/2025, clause 5', hi: 'विज्ञापन 05/2025, कंडिका 5' },
      url: advt,
    },
    {
      label: { en: 'Education and age (2025 notice)', hi: 'शिक्षा और आयु (2025 का विज्ञापन)' },
      value: { en: 'A graduate degree. Minimum age 20. Maximum age: unreserved men 37, unreserved women and backward and extremely backward classes 40, SC and ST 42. Check the counting dates in the notice.', hi: 'स्नातक डिग्री। न्यूनतम आयु 20 वर्ष। अधिकतम आयु: अनारक्षित पुरुष 37, अनारक्षित महिला और पिछड़ा व अत्यंत पिछड़ा वर्ग 40, अनुसूचित जाति और जनजाति 42 वर्ष। आयु गिनने की तारीख़ें विज्ञापन में देखें।' },
      ref: { en: 'Advt. 05/2025, clause 4', hi: 'विज्ञापन 05/2025, कंडिका 4' },
      url: advt,
    },
    {
      label: { en: 'Physical test (2025 notice)', hi: 'शारीरिक दक्षता परीक्षा (2025 का विज्ञापन)' },
      value: { en: 'Race: men 1.6 km (1 mile) in 6 minutes 30 seconds, women 1 km in 6 minutes. High jump, long jump and shot put each also have to be cleared.', hi: 'दौड़: पुरुष 1.6 किमी (1 मील) 6 मिनट 30 सेकंड में, महिला 1 किमी 6 मिनट में। ऊँची कूद, लंबी कूद और गोला फेंक भी अलग-अलग पास करने होते हैं।' },
      ref: { en: 'Advt. 05/2025, clause 5, physical efficiency test', hi: 'विज्ञापन 05/2025, कंडिका 5, शारीरिक दक्षता परीक्षा' },
      url: advt,
    },
    {
      label: { en: 'Height and chest (2025 notice)', hi: 'लंबाई और सीना (2025 का विज्ञापन)' },
      value: { en: 'Men: 165 cm (unreserved and backward class) or 160 cm (extremely backward class, SC, ST). Women: 155 cm and at least 48 kg. Men\'s chest 81/86 cm or 79/84 cm by category.', hi: 'पुरुष: 165 सेमी (अनारक्षित और पिछड़ा वर्ग) या 160 सेमी (अत्यंत पिछड़ा वर्ग, अनुसूचित जाति, जनजाति)। महिला: 155 सेमी और कम से कम 48 किलो। पुरुषों का सीना कोटि के अनुसार 81/86 सेमी या 79/84 सेमी।' },
      ref: { en: 'Advt. 05/2025, clause 4, physical standards', hi: 'विज्ञापन 05/2025, कंडिका 4, शारीरिक मानक' },
      url: advt,
    },
  ],
  pay: [
    {
      label: { en: 'Police Sub-Inspector', hi: 'पुलिस अवर निरीक्षक' },
      value: { en: 'Pay Level 6', hi: 'वेतन स्तर (लेवल) 6' },
      ref: { en: 'Advt. 05/2025, vacancy table', hi: 'विज्ञापन 05/2025, रिक्ति तालिका' },
      url: advt,
    },
  ],
  syllabus: [
    { name: { en: 'Preliminary exam', hi: 'प्रारंभिक परीक्षा' }, topics: { en: ['General knowledge', 'Current affairs'], hi: ['सामान्य ज्ञान', 'समसामयिक विषय'] } },
    { name: { en: 'Main exam, paper 1', hi: 'मुख्य परीक्षा, पत्र 1' }, topics: { en: ['General Hindi'], hi: ['सामान्य हिंदी'] } },
    {
      name: { en: 'Main exam, paper 2', hi: 'मुख्य परीक्षा, पत्र 2' },
      topics: {
        en: ['General studies', 'General science', 'Civics', 'Indian history', 'Indian geography', 'Mathematics and mental ability'],
        hi: ['सामान्य अध्ययन', 'सामान्य विज्ञान', 'नागरिक शास्त्र', 'भारतीय इतिहास', 'भारतीय भूगोल', 'गणित एवं मानसिक योग्यता'],
      },
    },
  ],
  syllabusSource: { name: 'BPSSC, Advt. No. 05/2025, clause 5', url: advt },
  notConfirmed: {
    en: [
      'The notice PDF is written in an old Hindi font. We read it carefully, but check the notice itself before you apply.',
      'The notice gives no detailed topic list for the preliminary exam beyond general knowledge and current affairs.',
    ],
    hi: [
      'विज्ञापन की PDF पुराने हिंदी फ़ॉन्ट में है। हमने ध्यान से पढ़ा है, फिर भी आवेदन से पहले मूल विज्ञापन ज़रूर देखें।',
      'विज्ञापन में प्रारंभिक परीक्षा के लिए सामान्य ज्ञान एवं समसामयिक विषयों के अलावा कोई विस्तृत विषय-सूची नहीं है।',
    ],
  },
  intro: {
    en: [
      'Bihar Police SI is the exam for Police Sub-Inspector in Bihar. The Bihar Police Subordinate Services Commission (BPSSC) runs it. Its 2025 notice (Advt. No. 05/2025) was for 1,799 posts.',
      'The preliminary exam is one paper of 100 general knowledge and current affairs questions, 2 marks each, in 2 hours, with 0.2 mark cut for a wrong answer. It only shortlists for the main exam, which decides the merit list.',
    ],
    hi: [
      'बिहार पुलिस SI बिहार में पुलिस अवर निरीक्षक की भर्ती परीक्षा है। इसे बिहार पुलिस अवर सेवा आयोग (BPSSC) कराता है। इसका 2025 का विज्ञापन (संख्या 05/2025) 1,799 पदों के लिए था।',
      'प्रारंभिक परीक्षा 2 घंटे का एक पत्र है, जिसमें सामान्य ज्ञान एवं समसामयिक विषयों के 100 प्रश्न होते हैं, हर प्रश्न 2 अंक का, और गलत उत्तर पर 0.2 अंक कटता है। यह केवल मुख्य परीक्षा के लिए छँटनी करती है; मेधा सूची मुख्य परीक्षा से बनती है।',
    ],
  },
  prepTips: {
    en: [
      'The whole preliminary paper is general knowledge, so revise history, geography, polity and science every week, along with Bihar facts from the Bihar GK sets.',
      'Read the news daily: current affairs is named in the notice as part of the preliminary exam.',
      'A wrong answer costs 0.2 of a 2-mark question, so attempt a question when you can rule out at least one option.',
      'Start General Hindi early: the main exam has a full Hindi paper that needs 30% to pass.',
    ],
    hi: [
      'पूरी प्रारंभिक परीक्षा सामान्य ज्ञान की है, इसलिए हर हफ़्ते इतिहास, भूगोल, राजव्यवस्था और विज्ञान दोहराएँ, साथ में बिहार GK सेट से बिहार के तथ्य।',
      'रोज़ समाचार पढ़ें: विज्ञापन में समसामयिक विषय प्रारंभिक परीक्षा का हिस्सा बताए गए हैं।',
      'गलत उत्तर पर 2 अंक के प्रश्न में से 0.2 अंक कटता है, इसलिए अगर कम से कम एक विकल्प हटा सकें तो प्रश्न करें।',
      'सामान्य हिंदी की तैयारी जल्दी शुरू करें: मुख्य परीक्षा में हिंदी का पूरा पत्र है जिसमें 30% अंक ज़रूरी हैं।',
    ],
  },
};
