// Exam pack: Kolkata Police Constable and Lady Constable (2024 recruitment by WBPRB), a guide from the board's notices.
const notice = 'https://www.wbpolice.gov.in/writereaddata/wbp/Notice_kp_const_28022024.pdf';
const vacancies = 'https://prb.wb.gov.in/uploads/recruitment/171015403570278.pdf';
const prelimDate = 'https://prb.wb.gov.in/uploads/recruitment/176475590542233.pdf';

export default {
  id: 'kolkata-police-constable',
  country: 'in',
  group: 'state',
  state: 'west-bengal',
  name: { en: 'Kolkata Police Constable', hi: 'कोलकाता पुलिस कांस्टेबल' },
  fullName: {
    en: 'Constables and Lady Constables in Kolkata Police, 2024 recruitment by the West Bengal Police Recruitment Board (WBPRB)',
    hi: 'कोलकाता पुलिस में कांस्टेबल और लेडी कांस्टेबल, पश्चिम बंगाल पुलिस भर्ती बोर्ड (WBPRB) की 2024 भर्ती',
  },
  // The notices we could read give eligibility, vacancies and the preliminary test date and time, but not the test's
  // subjects, questions, marks or negative marking ("Information to Applicants" could not be opened). So: guide only.
  patternConfirmed: false,
  mock: false,
  minutes: 60,
  marksPerQuestion: null,
  totalQuestions: null,
  totalMarks: null,
  negative: { value: null, label: { en: 'not stated in the notices read', hi: 'पढ़ी गई सूचनाओं में नहीं बताया गया' } },
  sections: [
    { subject: 'awareness', name: { en: 'Preliminary Written Test (subjects not stated in the notices read)', hi: 'प्रारंभिक लिखित परीक्षा (पढ़ी गई सूचनाओं में विषय नहीं बताए गए)' }, questions: null },
  ],
  source: { name: 'WBPRB, Notice No. 2025/23 (CONS.-LC-KP_24), dated 03/12/2025', url: prelimDate },
  official: { name: { en: 'West Bengal Police Recruitment Board, prb.wb.gov.in', hi: 'पश्चिम बंगाल पुलिस भर्ती बोर्ड, prb.wb.gov.in' }, url: 'https://prb.wb.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Preliminary Written Test (2024 recruitment)', hi: 'प्रारंभिक लिखित परीक्षा (2024 भर्ती)' },
      value: { en: 'Held on 21.12.2025 (Sunday), from 12:00 noon to 01:00 PM.', hi: '21.12.2025 (रविवार) को, दोपहर 12:00 से 01:00 बजे तक हुई।' },
      ref: { en: 'Notice No. 2025/23, dated 03/12/2025', hi: 'सूचना संख्या 2025/23, दिनांक 03/12/2025' },
      url: prelimDate,
    },
    {
      label: { en: 'Vacancies', hi: 'रिक्तियाँ' },
      value: { en: 'Constable 3,624 and Lady Constable 330 (revised).', hi: 'कांस्टेबल 3,624 और लेडी कांस्टेबल 330 (संशोधित)।' },
      ref: { en: 'Notice No. 2024/17 (CONS._LC_KP_24)', hi: 'सूचना संख्या 2024/17 (CONS._LC_KP_24)' },
      url: vacancies,
    },
    {
      label: { en: 'Age', hi: 'आयु' },
      value: {
        en: '18 to 30 years on 01.01.2024. Upper limit relaxed by 5 years for SC and ST, 3 years for OBC-A and OBC-B, 3 years for third gender, 5 years for Kolkata Police civic volunteers; ex-servicemen by their service, up to 40 years.',
        hi: '01.01.2024 को 18 से 30 वर्ष। ऊपरी सीमा में छूट: SC और ST को 5 वर्ष, OBC-A और OBC-B को 3 वर्ष, तृतीय लिंग को 3 वर्ष, कोलकाता पुलिस के सिविक वॉलंटियर को 5 वर्ष; पूर्व सैनिकों को सेवा के अनुसार, अधिकतम 40 वर्ष तक।',
      },
      ref: { en: 'Notice No. 2024/11 (CONS._LC_KP_24), clause 1', hi: 'सूचना संख्या 2024/11 (CONS._LC_KP_24), खंड 1' },
      url: notice,
    },
    {
      label: { en: 'Education and language', hi: 'शिक्षा और भाषा' },
      value: {
        en: 'Madhyamik pass from the West Bengal Board of Secondary Education, or equal. You must be able to speak, read and write Bengali (this does not apply to permanent residents of the Darjeeling and Kalimpong hill sub-divisions).',
        hi: 'पश्चिम बंगाल माध्यमिक शिक्षा बोर्ड से माध्यमिक पास, या समकक्ष। बांग्ला बोलना, पढ़ना और लिखना आना चाहिए (दार्जिलिंग और कलिम्पोंग पहाड़ी उपमंडलों के स्थायी निवासियों पर यह लागू नहीं)।',
      },
      ref: { en: 'Notice No. 2024/11, clauses 2 and 3', hi: 'सूचना संख्या 2024/11, खंड 2 और 3' },
      url: notice,
    },
    {
      label: { en: 'Applications (2024 recruitment)', hi: 'आवेदन (2024 भर्ती)' },
      value: { en: 'Online only, from 01.03.2024 to 29.03.2024.', hi: 'केवल ऑनलाइन, 01.03.2024 से 29.03.2024 तक।' },
      ref: { en: 'Notice No. 2024/11', hi: 'सूचना संख्या 2024/11' },
      url: notice,
    },
  ],
  notConfirmed: {
    en: [
      'Subjects, number of questions, marks and negative marking of the preliminary test, and the later stages of selection: the notices point to the board\'s "Information to Applicants" for details, and it could not be opened here.',
      'Time: the one hour shown is from the test\'s schedule (12:00 noon to 01:00 PM), not from a stated exam pattern.',
      'Pay, and any recruitment newer than the 2024 one.',
    ],
    hi: [
      'प्रारंभिक परीक्षा के विषय, प्रश्नों की संख्या, अंक और नेगेटिव मार्किंग, और चयन के बाद के चरण: सूचनाएँ इनके लिए बोर्ड की "Information to Applicants" की ओर इशारा करती हैं, और वह यहाँ नहीं खुल सकी।',
      'समय: दिखाया गया एक घंटा परीक्षा के कार्यक्रम (दोपहर 12:00 से 01:00 बजे) से है, किसी बताए गए परीक्षा पैटर्न से नहीं।',
      'वेतन, और 2024 के बाद की कोई नई भर्ती।',
    ],
  },
  intro: {
    en: [
      'The West Bengal Police Recruitment Board (WBPRB) recruits Constables and Lady Constables for Kolkata Police. The 2024 recruitment has 3,624 Constable and 330 Lady Constable vacancies, and its Preliminary Written Test was held on 21 December 2025.',
      'You need a Madhyamik pass and must speak, read and write Bengali (hill sub-divisions of Darjeeling and Kalimpong excepted). The notices we could read do not give the test\'s subjects or marks, so this page is a guide only.',
    ],
    hi: [
      'पश्चिम बंगाल पुलिस भर्ती बोर्ड (WBPRB) कोलकाता पुलिस के लिए कांस्टेबल और लेडी कांस्टेबल भर्ती करता है। 2024 की भर्ती में 3,624 कांस्टेबल और 330 लेडी कांस्टेबल की रिक्तियाँ हैं, और इसकी प्रारंभिक लिखित परीक्षा 21 दिसंबर 2025 को हुई।',
      'माध्यमिक पास होना चाहिए और बांग्ला बोलना, पढ़ना और लिखना आना चाहिए (दार्जिलिंग और कलिम्पोंग के पहाड़ी उपमंडलों को छोड़कर)। हम जो सूचनाएँ पढ़ सके उनमें परीक्षा के विषय या अंक नहीं हैं, इसलिए यह पेज केवल गाइड है।',
    ],
  },
  prepTips: {
    en: [
      'Read the board\'s "Information to Applicants" for your recruitment, which the notices point to for full instructions, before you prepare.',
      'Keep your Bengali reading and writing strong: it is a condition of eligibility for most candidates.',
      'Check prb.wb.gov.in often: the board announces test dates and results there through numbered notices.',
    ],
    hi: [
      'तैयारी से पहले अपनी भर्ती के लिए बोर्ड की "Information to Applicants" पढ़ें, जिसकी ओर सूचनाएँ पूरे निर्देशों के लिए इशारा करती हैं।',
      'बांग्ला पढ़ना और लिखना मज़बूत रखें: ज़्यादातर उम्मीदवारों के लिए यह पात्रता की शर्त है।',
      'prb.wb.gov.in नियमित देखें: बोर्ड वहीं क्रमांक वाली सूचनाओं से परीक्षा तिथियाँ और परिणाम बताता है।',
    ],
  },
};
