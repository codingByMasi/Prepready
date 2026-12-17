// Exam pack: Constable (Executive) Male and Female in Delhi Police, computer based exam run by SSC, from the 2025 notice.
const notice = 'https://delhipolice.gov.in/RecruitmentFile/63193_NoticeConstable2025.pdf';

export default {
  id: 'delhi-police-constable',
  country: 'in',
  group: 'ssc',
  name: { en: 'Delhi Police Constable (Executive)', hi: 'दिल्ली पुलिस कांस्टेबल (कार्यकारी)' },
  fullName: { en: 'Constable (Executive) Male and Female in Delhi Police Examination, conducted by SSC', hi: 'दिल्ली पुलिस में कांस्टेबल (कार्यकारी) पुरुष और महिला परीक्षा, SSC द्वारा' },
  minutes: 90,
  marksPerQuestion: 1,
  negative: { value: 0.25, label: { en: '−0.25 mark', hi: '−0.25 अंक' } },
  // We have no computer practice bank for Part D, so there is no mock test; its subject below is only a label.
  mock: false,
  sections: [
    { subject: 'awareness', bank: ['awareness', 'science'], name: { en: 'Part A: General Knowledge / Current Affairs', hi: 'भाग A: सामान्य ज्ञान / समसामयिकी' }, questions: 50 },
    { subject: 'reasoning', name: { en: 'Part B: Reasoning', hi: 'भाग B: रीज़निंग' }, questions: 25 },
    { subject: 'maths', name: { en: 'Part C: Numerical Ability', hi: 'भाग C: संख्यात्मक क्षमता' }, questions: 15 },
    { subject: 'science', name: { en: 'Part D: Computer Fundamentals, MS Excel, MS Word, Communication, Internet, WWW and Web Browsers', hi: 'भाग D: कंप्यूटर की मूल बातें, MS Excel, MS Word, संचार, इंटरनेट, WWW और वेब ब्राउज़र' }, questions: 10 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SSC notice for Constable (Executive) Male and Female in Delhi Police Examination, 2025 (dated 22-09-2025), on the Delhi Police website', url: notice },
  official: { name: { en: 'Staff Selection Commission, ssc.gov.in (recruitment notices also on delhipolice.gov.in)', hi: 'कर्मचारी चयन आयोग, ssc.gov.in (भर्ती सूचनाएँ delhipolice.gov.in पर भी)' }, url: 'https://ssc.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Computer based exam (2025 notice)', hi: 'कंप्यूटर आधारित परीक्षा (2025 की अधिसूचना)' },
      value: { en: 'One objective paper of 100 questions and 100 marks in 90 minutes, in English and Hindi. 0.25 mark is cut for each wrong answer.', hi: '90 मिनट में 100 प्रश्न और 100 अंक का एक वस्तुनिष्ठ पेपर, अंग्रेज़ी और हिंदी में। हर गलत उत्तर पर 0.25 अंक कटता है।' },
      ref: { en: '2025 notice, para 12.3 and 12.4', hi: '2025 की अधिसूचना, पैरा 12.3 और 12.4' },
      url: notice,
    },
    {
      label: { en: 'Selection stages', hi: 'चयन के चरण' },
      value: { en: 'Computer based exam, then the Physical Endurance and Measurement Test (PE&MT), then document verification and a medical examination.', hi: 'कंप्यूटर आधारित परीक्षा, फिर शारीरिक सहनशक्ति और माप परीक्षा (PE&MT), फिर दस्तावेज़ जाँच और चिकित्सा परीक्षा।' },
      ref: { en: '2025 notice, para 16.1', hi: '2025 की अधिसूचना, पैरा 16.1' },
      url: notice,
    },
    {
      label: { en: 'Vacancies (2025 notice)', hi: 'पद (2025 की अधिसूचना)' },
      value: { en: '7,565 in all (provisional): 4,408 men, 285 ex-servicemen (others), 376 ex-servicemen (commando) and 2,496 women.', hi: 'कुल 7,565 (अस्थायी): 4,408 पुरुष, 285 पूर्व सैनिक (अन्य), 376 पूर्व सैनिक (कमांडो) और 2,496 महिला।' },
      ref: { en: '2025 notice, para 3', hi: '2025 की अधिसूचना, पैरा 3' },
      url: notice,
    },
    {
      label: { en: 'Age (2025 notice)', hi: 'आयु (2025 की अधिसूचना)' },
      value: { en: '18 to 25 years on 01-07-2025 (born not earlier than 02-07-2000 and not later than 01-07-2007).', hi: '01-07-2025 को 18 से 25 वर्ष (जन्म 02-07-2000 से पहले नहीं और 01-07-2007 के बाद नहीं)।' },
      ref: { en: '2025 notice, para 5', hi: '2025 की अधिसूचना, पैरा 5' },
      url: notice,
    },
    {
      label: { en: 'Education and licence', hi: 'शिक्षा और लाइसेंस' },
      value: { en: '10+2 (Senior Secondary) from a recognised board by 21-10-2025. Men must hold a valid driving licence for a motorcycle or car (LMV) on the PE&MT date; a learner licence is not accepted.', hi: '21-10-2025 तक किसी मान्यता प्राप्त बोर्ड से 10+2 (सीनियर सेकेंडरी)। पुरुषों के पास PE&MT की तारीख़ पर मोटरसाइकिल या कार (LMV) का वैध ड्राइविंग लाइसेंस होना चाहिए; लर्नर लाइसेंस मान्य नहीं।' },
      ref: { en: '2025 notice, para 7.1 and 7.2', hi: '2025 की अधिसूचना, पैरा 7.1 और 7.2' },
      url: notice,
    },
    {
      label: { en: 'PE&MT, men (1600 m race, long jump, high jump)', hi: 'PE&MT, पुरुष (1600 मीटर दौड़, लंबी कूद, ऊँची कूद)' },
      value: { en: 'Up to 30 years: 6 minutes, 14 feet, 3 feet 9 inches. Above 30 to 40: 7 minutes, 13 feet, 3 feet 6 inches. Above 40: 8 minutes, 12 feet, 3 feet 3 inches.', hi: '30 वर्ष तक: 6 मिनट, 14 फ़ुट, 3 फ़ुट 9 इंच। 30 से ऊपर 40 तक: 7 मिनट, 13 फ़ुट, 3 फ़ुट 6 इंच। 40 से ऊपर: 8 मिनट, 12 फ़ुट, 3 फ़ुट 3 इंच।' },
      ref: { en: '2025 notice, para 12.13', hi: '2025 की अधिसूचना, पैरा 12.13' },
      url: notice,
    },
    {
      label: { en: 'PE&MT, women (1600 m race, long jump, high jump)', hi: 'PE&MT, महिला (1600 मीटर दौड़, लंबी कूद, ऊँची कूद)' },
      value: { en: 'Up to 30 years: 8 minutes, 10 feet, 3 feet. Above 30 to 40: 9 minutes, 9 feet, 2 feet 9 inches. Above 40: 10 minutes, 8 feet, 2 feet 6 inches.', hi: '30 वर्ष तक: 8 मिनट, 10 फ़ुट, 3 फ़ुट। 30 से ऊपर 40 तक: 9 मिनट, 9 फ़ुट, 2 फ़ुट 9 इंच। 40 से ऊपर: 10 मिनट, 8 फ़ुट, 2 फ़ुट 6 इंच।' },
      ref: { en: '2025 notice, para 12.16', hi: '2025 की अधिसूचना, पैरा 12.16' },
      url: notice,
    },
    {
      label: { en: 'Height and chest', hi: 'लंबाई और सीना' },
      value: { en: 'Men: height 170 cm (5 cm less for hill area residents such as Garhwalis, Kumaonis, Gorkhas, Dogras and Marathas, for ST candidates, and for sons of Delhi Police personnel); chest 81 cm with at least 4 cm expansion. Women: height 157 cm (2 cm less for hill area residents and SC/ST candidates, 5 cm less for daughters of Delhi Police personnel).', hi: 'पुरुष: लंबाई 170 सेमी (पहाड़ी क्षेत्र के निवासी जैसे गढ़वाली, कुमाऊँनी, गोरखा, डोगरा और मराठा, ST उम्मीदवार, और दिल्ली पुलिस कर्मियों के बेटों के लिए 5 सेमी कम); सीना 81 सेमी और कम से कम 4 सेमी फुलाव। महिला: लंबाई 157 सेमी (पहाड़ी क्षेत्र की निवासी और SC/ST उम्मीदवारों के लिए 2 सेमी कम, दिल्ली पुलिस कर्मियों की बेटियों के लिए 5 सेमी कम)।' },
      ref: { en: '2025 notice, para 12.15 and 12.19', hi: '2025 की अधिसूचना, पैरा 12.15 और 12.19' },
      url: notice,
    },
  ],
  pay: [
    {
      label: { en: 'Constable (Executive), Group C', hi: 'कांस्टेबल (कार्यकारी), ग्रुप C' },
      value: { en: 'Pay Level-3 (Rs. 21,700-69,100)', hi: 'वेतन स्तर-3 (रु. 21,700-69,100)' },
      ref: { en: '2025 notice, para 2', hi: '2025 की अधिसूचना, पैरा 2' },
      url: notice,
    },
  ],
  syllabus: [
    {
      name: { en: 'General Knowledge / Current Affairs', hi: 'सामान्य ज्ञान / समसामयिकी' },
      topics: {
        en: ['General awareness and current events', 'India and its neighbouring countries', 'Sports', 'History', 'Culture', 'Geography', 'Indian economy', 'General polity and Indian Constitution', 'Scientific research'],
        hi: ['सामान्य जागरूकता और समसामयिक घटनाएँ', 'भारत और उसके पड़ोसी देश', 'खेल', 'इतिहास', 'संस्कृति', 'भूगोल', 'भारतीय अर्थव्यवस्था', 'सामान्य राजव्यवस्था और भारतीय संविधान', 'वैज्ञानिक अनुसंधान'],
      },
    },
    {
      name: { en: 'Reasoning', hi: 'रीज़निंग' },
      topics: {
        en: ['Analogies', 'Similarities and differences', 'Spatial visualization and spatial orientation', 'Visual memory', 'Discrimination and observation', 'Relationship concepts', 'Arithmetical reasoning and figural classification', 'Arithmetic number series', 'Non-verbal series', 'Coding and decoding'],
        hi: ['सादृश्य', 'समानताएँ और अंतर', 'स्थान कल्पना और दिशा-स्थिति', 'दृश्य स्मृति', 'भेद पहचानना और अवलोकन', 'संबंध अवधारणाएँ', 'अंकगणितीय तर्क और आकृति वर्गीकरण', 'अंकगणितीय संख्या श्रृंखला', 'अशाब्दिक श्रृंखला', 'कोडिंग और डिकोडिंग'],
      },
    },
    {
      name: { en: 'Numerical Ability', hi: 'संख्यात्मक क्षमता' },
      topics: {
        en: ['Number systems', 'Whole numbers, decimals, fractions and relationship between numbers', 'Fundamental arithmetical operations', 'Percentages', 'Ratio and proportion', 'Averages', 'Interest', 'Profit and loss', 'Discount', 'Mensuration', 'Time and distance', 'Time and work'],
        hi: ['संख्या पद्धति', 'पूर्ण संख्याएँ, दशमलव, भिन्न और संख्याओं के बीच संबंध', 'मूल अंकगणितीय संक्रियाएँ', 'प्रतिशत', 'अनुपात और समानुपात', 'औसत', 'ब्याज', 'लाभ और हानि', 'छूट', 'क्षेत्रमिति', 'समय और दूरी', 'समय और कार्य'],
      },
    },
    {
      name: { en: 'Computer Fundamentals, MS Excel, MS Word, Communication, Internet', hi: 'कंप्यूटर की मूल बातें, MS Excel, MS Word, संचार, इंटरनेट' },
      topics: {
        en: ['Word processing: opening and closing documents, text creation, formatting', 'Spreadsheet: elements, editing of cells, functions and formulas', 'E-mail: basics, sending and receiving', 'Internet services, URL, HTTP, FTP', 'Web sites, blogs, web browsing software, search engines', 'Chat, video conferencing, e-banking'],
        hi: ['वर्ड प्रोसेसिंग: दस्तावेज़ खोलना और बंद करना, टेक्स्ट बनाना, फ़ॉर्मेटिंग', 'स्प्रेडशीट: तत्व, सेल संपादन, फ़ंक्शन और फ़ॉर्मूले', 'ई-मेल: मूल बातें, भेजना और पाना', 'इंटरनेट सेवाएँ, URL, HTTP, FTP', 'वेबसाइट, ब्लॉग, वेब ब्राउज़िंग सॉफ़्टवेयर, सर्च इंजन', 'चैट, वीडियो कॉन्फ़्रेंसिंग, ई-बैंकिंग'],
      },
    },
  ],
  syllabusSource: { name: 'SSC notice for Constable (Executive) in Delhi Police Examination, 2025, para 12.10', url: notice },
  intro: {
    en: [
      'Delhi Police Constable (Executive) is the exam for men and women constables in Delhi Police, run by the Staff Selection Commission. The 2025 notice was for 7,565 posts at Pay Level-3.',
      'The computer based exam has 100 questions of 1 mark in 90 minutes: 50 general knowledge, 25 reasoning, 15 numerical ability and 10 computer questions, with 0.25 mark cut for a wrong answer. Then comes a race, long jump and high jump, and a height check.',
    ],
    hi: [
      'दिल्ली पुलिस कांस्टेबल (कार्यकारी) दिल्ली पुलिस में पुरुष और महिला कांस्टेबल की परीक्षा है, जिसे कर्मचारी चयन आयोग कराता है। 2025 की अधिसूचना वेतन स्तर-3 पर 7,565 पदों के लिए थी।',
      'कंप्यूटर आधारित परीक्षा में 90 मिनट में 1 अंक वाले 100 प्रश्न होते हैं: 50 सामान्य ज्ञान, 25 रीज़निंग, 15 संख्यात्मक क्षमता और 10 कंप्यूटर के, गलत उत्तर पर 0.25 अंक कटता है। इसके बाद दौड़, लंबी कूद, ऊँची कूद और लंबाई की जाँच होती है।',
    ],
  },
  prepTips: {
    en: [
      'General knowledge is half the paper (50 of 100 questions): read current affairs daily and revise static GK every week.',
      'The 10 computer questions are on MS Word, MS Excel, e-mail and the internet: practise these on a real computer.',
      'Start running early: men up to 30 years must run 1600 metres in 6 minutes, women in 8 minutes (2025 notice).',
      'Men need a valid motorcycle or car driving licence by the PE&MT date, so apply for it in time.',
    ],
    hi: [
      'सामान्य ज्ञान आधा पेपर है (100 में से 50 प्रश्न): रोज़ करंट अफ़ेयर्स पढ़ें और हर हफ़्ते स्टैटिक GK दोहराएँ।',
      'कंप्यूटर के 10 प्रश्न MS Word, MS Excel, ई-मेल और इंटरनेट पर होते हैं: इन्हें असली कंप्यूटर पर चलाकर अभ्यास करें।',
      'दौड़ की तैयारी जल्दी शुरू करें: 30 वर्ष तक के पुरुषों को 1600 मीटर 6 मिनट में और महिलाओं को 8 मिनट में दौड़ना होता है (2025 की अधिसूचना)।',
      'पुरुषों को PE&MT की तारीख़ तक मोटरसाइकिल या कार का वैध ड्राइविंग लाइसेंस चाहिए, इसलिए समय पर आवेदन करें।',
    ],
  },
};
