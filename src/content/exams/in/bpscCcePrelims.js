// Exam pack: BPSC Integrated 72nd Combined Competitive Exam (preliminary), Bihar, from the 2026 advertisement (guide only).
const advt = 'https://bpsc.bihar.gov.in/wp-content/uploads/BPSC_content/Notices/Advertisement-Integrated-72th-CCE-PT_BPSC-20260505-p1euvo.pdf';

export default {
  id: 'bpsc-cce-prelims',
  country: 'in',
  group: 'state',
  state: 'bihar',
  name: { en: 'BPSC CCE Prelims', hi: 'BPSC संयुक्त प्रतियोगिता प्रारंभिक' },
  fullName: {
    en: 'Bihar Public Service Commission, Integrated 72nd Combined Competitive Examination (Preliminary)',
    hi: 'बिहार लोक सेवा आयोग, एकीकृत 72वीं संयुक्त प्रतियोगिता (प्रारंभिक) परीक्षा',
  },
  // The advertisement gives 150 marks and 2 hours but not the number of questions, so marks per question and a mock test are not possible.
  patternConfirmed: false,
  mock: false,
  minutes: 120,
  marksPerQuestion: null,
  totalMarks: 150,
  negative: { value: null, label: { en: '−1/3 for each wrong answer, as written in the advertisement', hi: 'हर गलत उत्तर पर −1/3, जैसा विज्ञापन में लिखा है' } },
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'General Studies (one paper, 150 marks)', hi: 'सामान्य अध्ययन (एक प्रश्न पत्र, 150 अंक)' }, questions: null },
  ],
  setsFrom: ['bihar-police-constable', 'ssc-gd', 'rrb-ntpc'],
  source: { name: 'BPSC, advertisement for the Integrated 72nd Combined Competitive Examination (Preliminary), listed 05-05-2026, Part I', url: advt },
  official: { name: { en: 'Bihar Public Service Commission, bpsc.bihar.gov.in', hi: 'बिहार लोक सेवा आयोग, bpsc.bihar.gov.in' }, url: 'https://bpsc.bihar.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Preliminary exam (72nd CCE)', hi: 'प्रारंभिक परीक्षा (72वीं संयुक्त प्रतियोगिता)' },
      value: {
        en: 'One objective General Studies paper, 150 marks, 2 hours. Each question has five options, A to E. Option E means "not attempting" and must be marked if you skip a question; leaving all five blank costs 1/3 mark. A wrong answer costs 1/3.',
        hi: 'सामान्य अध्ययन का एक वस्तुनिष्ठ प्रश्न पत्र, 150 अंक, 2 घंटे। हर प्रश्न में पाँच विकल्प, A से E। विकल्प E का अर्थ है "प्रयास नहीं किया" और प्रश्न छोड़ने पर इसे भरना ज़रूरी है; पाँचों खाली छोड़ने पर 1/3 अंक कटता है। गलत उत्तर पर 1/3 कटता है।',
      },
      ref: { en: '2026 advertisement, Part I, page 6', hi: '2026 का विज्ञापन, भाग I, पेज 6' },
      url: advt,
    },
    {
      label: { en: 'Prelims is for shortlisting', hi: 'प्रारंभिक परीक्षा केवल छँटनी के लिए' },
      value: {
        en: 'Prelims marks only shortlist candidates for the main exam, about 10 times the vacancies. Minimum marks to qualify: General 40%, BC 36.5%, EBC 34%, SC, ST, women and persons with disability 32%.',
        hi: 'प्रारंभिक परीक्षा के अंक केवल मुख्य परीक्षा के लिए छँटनी करते हैं, रिक्तियों के लगभग 10 गुना। अर्हता के न्यूनतम अंक: सामान्य 40%, पिछड़ा वर्ग 36.5%, अत्यंत पिछड़ा वर्ग 34%, अनुसूचित जाति, जनजाति, महिला और दिव्यांग 32%।',
      },
      ref: { en: '2026 advertisement, pages 6-7', hi: '2026 का विज्ञापन, पेज 6-7' },
      url: advt,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: {
        en: 'General Hindi 100 marks (3 hours, 30% needed, not counted in merit); General Studies Paper 1, 300 marks (3 hours); General Studies Paper 2, 300 marks (3 hours); Essay 300 marks (3 hours); one optional subject, 100 marks, 100 multiple choice questions in 2 hours, qualifying only (37 subjects to choose from).',
        hi: 'सामान्य हिंदी 100 अंक (3 घंटे, 30% ज़रूरी, मेधा में नहीं जुड़ता); सामान्य अध्ययन प्रश्न पत्र 1, 300 अंक (3 घंटे); सामान्य अध्ययन प्रश्न पत्र 2, 300 अंक (3 घंटे); निबंध 300 अंक (3 घंटे); एक वैकल्पिक विषय, 100 अंक, 2 घंटे में 100 बहुविकल्पीय प्रश्न, केवल अर्हक (37 विषयों में से एक)।',
      },
      ref: { en: '2026 advertisement, Part II, page 7', hi: '2026 का विज्ञापन, भाग II, पेज 7' },
      url: advt,
    },
    {
      label: { en: 'Education', hi: 'शिक्षा' },
      value: { en: 'A graduate degree. Some posts (such as CDPO, finance officer and SDPO) need particular subjects; see the advertisement.', hi: 'स्नातक उपाधि। कुछ पदों (जैसे CDPO, वित्त पदाधिकारी और SDPO) के लिए ख़ास विषय चाहिए; विज्ञापन देखें।' },
      ref: { en: '2026 advertisement, para 2, page 3', hi: '2026 का विज्ञापन, कंडिका 2, पेज 3' },
      url: advt,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: {
        en: 'Counted on 01-08-2026. Minimum 20, 21 or 22 years depending on the post. Maximum: unreserved men 37; unreserved women and BC/EBC 40; SC and ST 42; persons with disability 10 years more.',
        hi: '01-08-2026 को गिनी जाती है। न्यूनतम 20, 21 या 22 वर्ष, पद के अनुसार। अधिकतम: अनारक्षित पुरुष 37; अनारक्षित महिला और पिछड़ा/अत्यंत पिछड़ा वर्ग 40; अनुसूचित जाति और जनजाति 42; दिव्यांग 10 वर्ष अधिक।',
      },
      ref: { en: '2026 advertisement, para 4, page 5', hi: '2026 का विज्ञापन, कंडिका 4, पेज 5' },
      url: advt,
    },
    {
      label: { en: 'Fee', hi: 'शुल्क' },
      value: { en: 'Rs 100 for each exam. Rs 200 more as a biometric fee if no Aadhaar is given.', hi: 'हर परीक्षा के लिए ₹100। आधार न देने पर ₹200 बायोमेट्रिक शुल्क अलग से।' },
      ref: { en: '2026 advertisement, para 6, page 6', hi: '2026 का विज्ञापन, कंडिका 6, पेज 6' },
      url: advt,
    },
  ],
  pay: [
    {
      label: { en: 'Posts in this advertisement', hi: 'इस विज्ञापन के पद' },
      value: { en: 'Most posts at Pay Level 9; some at Level 7 and Level 6. See the post tables in the advertisement.', hi: 'ज़्यादातर पद वेतन स्तर 9 के; कुछ स्तर 7 और स्तर 6 के। पदों की तालिकाएँ विज्ञापन में देखें।' },
      ref: { en: '2026 advertisement, post tables, pages 1-2', hi: '2026 का विज्ञापन, पदों की तालिकाएँ, पेज 1-2' },
      url: advt,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions the preliminary paper has: the advertisement gives the total marks (150) but not the number of questions, so the marks per question are not known either.',
      'The exact number of posts: the total row in the scanned post table needs a clearer check. See the advertisement and BPSC corrigenda.',
      'Application dates: they are in a separate BPSC notice we did not read.',
    ],
    hi: [
      'प्रारंभिक प्रश्न पत्र में कितने प्रश्न हैं: विज्ञापन कुल अंक (150) बताता है पर प्रश्नों की संख्या नहीं, इसलिए हर प्रश्न के अंक भी पता नहीं।',
      'पदों की सही संख्या: स्कैन की गई पद तालिका की कुल वाली पंक्ति को और साफ़ जाँचना बाक़ी है। विज्ञापन और BPSC के शुद्धिपत्र देखें।',
      'आवेदन की तारीख़ें: ये BPSC की एक अलग सूचना में हैं जिसे हमने नहीं पढ़ा।',
    ],
  },
  intro: {
    en: [
      'The BPSC Combined Competitive Examination fills Bihar state services posts. The Bihar Public Service Commission runs it, with a preliminary exam and then a main exam. This guide is for the Integrated 72nd exam, advertised in May 2026.',
      'The preliminary exam is one General Studies paper of 150 marks in 2 hours, with five options per question and 1/3 cut for a wrong answer. It only shortlists candidates for the main exam.',
    ],
    hi: [
      'BPSC संयुक्त प्रतियोगिता परीक्षा से बिहार राज्य सेवाओं के पद भरे जाते हैं। इसे बिहार लोक सेवा आयोग कराता है, पहले प्रारंभिक और फिर मुख्य परीक्षा। यह गाइड एकीकृत 72वीं परीक्षा के लिए है, जिसका विज्ञापन मई 2026 में आया।',
      'प्रारंभिक परीक्षा 2 घंटे में 150 अंकों का सामान्य अध्ययन का एक प्रश्न पत्र है, हर प्रश्न में पाँच विकल्प और गलत उत्तर पर 1/3 कटता है। यह केवल मुख्य परीक्षा के लिए छँटनी करती है।',
    ],
  },
  prepTips: {
    en: [
      'Mark option E for every question you skip: leaving all five options blank also costs marks.',
      'A wrong answer costs 1/3, so answer only when you can rule out most options.',
      'Learn Bihar history, geography and economy along with national GK; the Bihar GK sets are a start.',
      'Start writing practice for the main exam early: three of its papers are 300 marks each.',
    ],
    hi: [
      'जो प्रश्न छोड़ें उसमें विकल्प E ज़रूर भरें: पाँचों विकल्प खाली छोड़ने पर भी अंक कटते हैं।',
      'गलत उत्तर पर 1/3 कटता है, इसलिए तभी उत्तर दें जब ज़्यादातर विकल्प हटा सकें।',
      'राष्ट्रीय GK के साथ बिहार का इतिहास, भूगोल और अर्थव्यवस्था पढ़ें; बिहार GK सेट से शुरुआत करें।',
      'मुख्य परीक्षा के लिए लिखने का अभ्यास जल्दी शुरू करें: इसके तीन प्रश्न पत्र 300-300 अंक के हैं।',
    ],
  },
};
