// Exam pack: RRB Isolated Categories computer based test, from the official CEN 08/2025 notice.
const cen = 'https://www.rrbcdg.gov.in/uploads/2025/08-ISOL/082025-ISOL_CEN-Hi.pdf';
const cen2024 = 'https://rrbchennai.gov.in/cen-072024-Ministerial-and-Isolated-Categories_view.html';
const post = (en, hi, value, valueHi) => ({ label: { en, hi }, value: { en: value, hi: valueHi }, ref: { en: 'CEN 08/2025, vacancy table', hi: 'CEN 08/2025, रिक्तियों की तालिका' }, url: cen });

export default {
  id: 'rrb-isolated-categories',
  country: 'in',
  group: 'railway',
  setsFrom: ['rrb-group-d', 'rrb-ntpc'],
  name: { en: 'RRB Ministerial and Isolated Categories', hi: 'RRB मिनिस्टीरियल और आइसोलेटेड श्रेणियाँ' },
  fullName: { en: 'RRB Isolated Categories (CEN 08/2025), computer based test', hi: 'RRB आइसोलेटेड श्रेणियाँ (CEN 08/2025), कंप्यूटर आधारित टेस्ट' },
  // Half the paper tests the post's own professional subject (law, translation, chemistry and so on), which this site has no practice for, so there is no mock test.
  mock: false,
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 1 / 3, label: { en: '−1/3 mark', hi: '−1/3 अंक' } },
  // Pattern for every post except Junior Translator (Hindi); the notice calls this split indicative.
  sections: [
    // No practice bank fits this section; awareness is only a label here.
    { subject: 'awareness', name: { en: 'Professional Ability', hi: 'व्यावसायिक क्षमता' }, questions: 50 },
    { subject: 'awareness', name: { en: 'General Awareness', hi: 'सामान्य जागरूकता' }, questions: 15 },
    { subject: 'reasoning', name: { en: 'General Intelligence and Reasoning', hi: 'सामान्य बुद्धि और तर्क' }, questions: 15 },
    { subject: 'maths', name: { en: 'Mathematics', hi: 'गणित' }, questions: 10 },
    { subject: 'science', name: { en: 'General Science', hi: 'सामान्य विज्ञान' }, questions: 10 },
  ],
  source: { name: 'Railway Recruitment Boards, CEN 08/2025 (Isolated Categories), paras 13.5 and 13.8', url: cen },
  official: { name: { en: 'Railway Recruitment Board Chandigarh, rrbcdg.gov.in (or your regional RRB website)', hi: 'रेलवे भर्ती बोर्ड चंडीगढ़, rrbcdg.gov.in (या आपके क्षेत्र की RRB वेबसाइट)' }, url: 'https://www.rrbcdg.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'CBT (2025 notice)', hi: 'CBT (2025 की सूचना)' },
      value: { en: '100 questions, 1 mark each, 90 minutes, 1/3 mark cut for each wrong answer. For all posts except Junior Translator: Professional Ability 50, General Awareness 15, General Intelligence and Reasoning 15, Mathematics 10, General Science 10. The notice calls this split indicative.', hi: '100 प्रश्न, हर प्रश्न 1 अंक, 90 मिनट, हर गलत उत्तर पर 1/3 अंक कटता है। जूनियर ट्रांसलेटर को छोड़कर सभी पदों के लिए: व्यावसायिक क्षमता 50, सामान्य जागरूकता 15, सामान्य बुद्धि और तर्क 15, गणित 10, सामान्य विज्ञान 10। सूचना इस बँटवारे को सांकेतिक कहती है।' },
      ref: { en: 'CEN 08/2025, paras 13.5 and 13.8', hi: 'CEN 08/2025, पैरा 13.5 और 13.8' },
      url: cen,
    },
    {
      label: { en: 'Junior Translator (Hindi)', hi: 'जूनियर ट्रांसलेटर (हिंदी)' },
      value: { en: 'At least half the CBT tests language (20% English, 30% Hindi); the rest covers general knowledge, general intelligence, simple arithmetic and basic computer knowledge. Then a translation test, which needs 60% to pass; merit is on CBT marks.', hi: 'CBT का कम से कम आधा हिस्सा भाषा का होता है (20% अंग्रेज़ी, 30% हिंदी); बाकी में सामान्य ज्ञान, सामान्य बुद्धि, सरल अंकगणित और कंप्यूटर की बुनियादी जानकारी है। इसके बाद अनुवाद परीक्षा होती है, जिसमें पास होने के लिए 60% चाहिए; मेरिट CBT के अंकों से बनती है।' },
      ref: { en: 'CEN 08/2025, para 13.11', hi: 'CEN 08/2025, पैरा 13.11' },
      url: cen,
    },
    {
      label: { en: 'Minimum marks to qualify', hi: 'पास होने के न्यूनतम अंक' },
      value: { en: 'UR 40%, EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%.', hi: 'UR 40%, EWS 40%, OBC (NCL) 30%, SC 30%, ST 25%।' },
      ref: { en: 'CEN 08/2025, para 13.8', hi: 'CEN 08/2025, पैरा 13.8' },
      url: cen,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'A single stage CBT, then document verification and a medical examination (plus the translation test for Junior Translator).', hi: 'एक चरण का CBT, फिर दस्तावेज़ सत्यापन और चिकित्सा परीक्षा (जूनियर ट्रांसलेटर के लिए अनुवाद परीक्षा भी)।' },
      ref: { en: 'CEN 08/2025, paras 13.3 and 13.11', hi: 'CEN 08/2025, पैरा 13.3 और 13.11' },
      url: cen,
    },
    {
      label: { en: 'Vacancies and dates (2025 notice)', hi: 'रिक्तियाँ और तारीख़ें (2025 की सूचना)' },
      value: { en: '312 posts across all RRBs. Online applications were open from 30.12.2025 to 29.01.2026. Ages are counted on 01.01.2026.', hi: 'सभी RRB में कुल 312 पद। ऑनलाइन आवेदन 30.12.2025 से 29.01.2026 तक खुले थे। आयु 01.01.2026 को गिनी जाती है।' },
      ref: { en: 'CEN 08/2025, para 2.0 and important dates', hi: 'CEN 08/2025, पैरा 2.0 और महत्वपूर्ण तारीख़ें' },
      url: cen,
    },
    {
      label: { en: 'Earlier notice', hi: 'पिछली सूचना' },
      value: { en: 'The previous round, CEN 07/2024, was called Ministerial and Isolated Categories. The 2025 notice covers Isolated Categories posts.', hi: 'पिछला दौर, CEN 07/2024, मिनिस्टीरियल और आइसोलेटेड श्रेणियाँ कहलाता था। 2025 की सूचना आइसोलेटेड श्रेणियों के पदों की है।' },
      ref: { en: 'RRB Chennai, CEN 07/2024 page title', hi: 'RRB चेन्नई, CEN 07/2024 पेज का शीर्षक' },
      url: cen2024,
    },
  ],
  pay: [
    post('Chief Law Assistant', 'चीफ़ लॉ असिस्टेंट', 'Level 7, initial pay Rs 44,900; 22 posts; age 18 to 40.', 'लेवल 7, प्रारंभिक वेतन ₹44,900; 22 पद; आयु 18 से 40 वर्ष।'),
    post('Public Prosecutor', 'पब्लिक प्रॉसिक्यूटर', 'Level 7, initial pay Rs 44,900; 7 posts; age 18 to 32.', 'लेवल 7, प्रारंभिक वेतन ₹44,900; 7 पद; आयु 18 से 32 वर्ष।'),
    post('Scientific Supervisor (Ergonomics and Training)', 'साइंटिफ़िक सुपरवाइज़र (एर्गोनॉमिक्स और ट्रेनिंग)', 'Level 7, initial pay Rs 44,900; 1 post; age 18 to 35.', 'लेवल 7, प्रारंभिक वेतन ₹44,900; 1 पद; आयु 18 से 35 वर्ष।'),
    post('Junior Translator (Hindi)', 'जूनियर ट्रांसलेटर (हिंदी)', 'Level 6, initial pay Rs 35,400; 202 posts; age 18 to 33.', 'लेवल 6, प्रारंभिक वेतन ₹35,400; 202 पद; आयु 18 से 33 वर्ष।'),
    post('Senior Publicity Inspector', 'सीनियर पब्लिसिटी इंस्पेक्टर', 'Level 6, initial pay Rs 35,400; 15 posts; age 18 to 33.', 'लेवल 6, प्रारंभिक वेतन ₹35,400; 15 पद; आयु 18 से 33 वर्ष।'),
    post('Staff and Welfare Inspector', 'स्टाफ़ एंड वेलफ़ेयर इंस्पेक्टर', 'Level 6, initial pay Rs 35,400; 24 posts; age 18 to 33.', 'लेवल 6, प्रारंभिक वेतन ₹35,400; 24 पद; आयु 18 से 33 वर्ष।'),
    post('Scientific Assistant (Training)', 'साइंटिफ़िक असिस्टेंट (ट्रेनिंग)', 'Level 6, initial pay Rs 35,400; 2 posts; age 18 to 35.', 'लेवल 6, प्रारंभिक वेतन ₹35,400; 2 पद; आयु 18 से 35 वर्ष।'),
    post('Lab Assistant Grade III (Chemist and Metallurgist)', 'लैब असिस्टेंट ग्रेड III (केमिस्ट और मेटलर्जिस्ट)', 'Level 2, initial pay Rs 19,900; 39 posts; age 18 to 30.', 'लेवल 2, प्रारंभिक वेतन ₹19,900; 39 पद; आयु 18 से 30 वर्ष।'),
  ],
  intro: {
    en: [
      'RRB Isolated Categories fills small groups of specialist railway posts, such as Junior Translator (Hindi), Chief Law Assistant, Public Prosecutor and Staff and Welfare Inspector. The earlier round was called Ministerial and Isolated Categories. The 2025 notice (CEN 08/2025) was for 312 posts.',
      'There is one computer based test of 100 questions in 90 minutes, with 1/3 mark cut for a wrong answer. For most posts, 50 questions test the post\'s own subject and 50 are general: awareness, reasoning, maths and science.',
    ],
    hi: [
      'RRB आइसोलेटेड श्रेणियों से रेलवे के छोटे विशेष पद भरे जाते हैं, जैसे जूनियर ट्रांसलेटर (हिंदी), चीफ़ लॉ असिस्टेंट, पब्लिक प्रॉसिक्यूटर और स्टाफ़ एंड वेलफ़ेयर इंस्पेक्टर। पिछला दौर मिनिस्टीरियल और आइसोलेटेड श्रेणियाँ कहलाता था। 2025 की सूचना (CEN 08/2025) 312 पदों के लिए थी।',
      'इसमें 90 मिनट में 100 प्रश्नों का एक कंप्यूटर आधारित टेस्ट होता है, और गलत उत्तर पर 1/3 अंक कटता है। ज़्यादातर पदों में 50 प्रश्न पद के अपने विषय के होते हैं और 50 सामान्य: जागरूकता, रीज़निंग, गणित और विज्ञान।',
    ],
  },
  prepTips: {
    en: [
      'Half the paper is your own subject (law, translation, chemistry and so on): plan most of your study around the post syllabus in the notice.',
      'Use the practice sets here for the general half: 15 reasoning, 15 awareness, 10 maths and 10 science questions.',
      'Junior Translator candidates should practise English and Hindi grammar and translation daily, since at least half the CBT is language.',
      'A wrong answer costs 1/3 mark, so skip a question you cannot narrow down.',
    ],
    hi: [
      'आधा पेपर आपके अपने विषय का है (क़ानून, अनुवाद, रसायन आदि): अपनी ज़्यादातर पढ़ाई सूचना में दिए पद के पाठ्यक्रम के अनुसार करें।',
      'सामान्य वाले आधे हिस्से के लिए यहाँ के अभ्यास सेट करें: रीज़निंग 15, जागरूकता 15, गणित 10 और विज्ञान 10 प्रश्न।',
      'जूनियर ट्रांसलेटर के उम्मीदवार रोज़ अंग्रेज़ी और हिंदी व्याकरण और अनुवाद का अभ्यास करें, क्योंकि CBT का कम से कम आधा हिस्सा भाषा का है।',
      'गलत उत्तर पर 1/3 अंक कटता है, इसलिए जिस प्रश्न में विकल्प कम न कर पाएँ उसे छोड़ दें।',
    ],
  },
};
