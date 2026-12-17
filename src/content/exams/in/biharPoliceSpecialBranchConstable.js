// Exam pack: Bihar Police Special Branch Constable (General Duty Close Cadre) written exam by CSBC, from Advt. No. 01/2026; Paper I shown as sections, Paper II in facts.
const advt = 'https://csbc.bihar.gov.in/Advt/Advt-01-2026-Special%20Branch%20Constable.pdf';

export default {
  id: 'bihar-police-special-branch-constable',
  country: 'in',
  group: 'state',
  state: 'bihar',
  name: { en: 'Bihar Police Special Branch Constable', hi: 'बिहार पुलिस विशेष शाखा सिपाही' },
  fullName: {
    en: 'Bihar Police Special Branch Constable (General Duty Close Cadre), written exam by CSBC, Advt. No. 01/2026',
    hi: 'बिहार पुलिस विशेष शाखा सिपाही (सामान्य कर्तव्य बंद संवर्ग), केन्द्रीय चयन पर्षद (सिपाही भर्ती) की लिखित परीक्षा, विज्ञापन संख्या 01/2026',
  },
  // Paper I is shown here and is what the mock tests follow. Paper II (same time and marking) is described in the facts.
  minutes: 90,
  marksPerQuestion: 1,
  totalMarks: 100,
  negative: { value: 0.25, label: { en: '−0.25 mark for each wrong answer', hi: 'हर गलत उत्तर पर −0.25 अंक' } },
  sections: [
    { subject: 'reasoning', name: { en: 'Paper I: Reasoning and Analytical Ability', hi: 'पेपर I: तर्कशक्ति एवं विश्लेषणात्मक क्षमता' }, questions: 50 },
    { subject: 'english', name: { en: 'Paper I: English Grammar, Comprehension and Translation', hi: 'पेपर I: अंग्रेज़ी व्याकरण, बोध और अनुवाद' }, questions: 30 },
    { subject: 'hindi', name: { en: 'Paper I: Hindi Grammar', hi: 'पेपर I: हिंदी व्याकरण' }, questions: 20 },
  ],
  // Bihar GK sets come from the Bihar Police Constable pool; maths and general studies from SSC GD and RRB NTPC help with Paper II.
  setsFrom: ['bihar-police-constable', 'ssc-gd', 'rrb-ntpc'],
  source: { name: 'CSBC Bihar, Special Branch Constable Advt. No. 01/2026 (83 posts), pages 4 and 5', url: advt },
  official: { name: { en: 'Central Selection Board of Constable, Bihar, csbc.bihar.gov.in', hi: 'केन्द्रीय चयन पर्षद (सिपाही भर्ती), बिहार, csbc.bihar.gov.in' }, url: 'https://csbc.bihar.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam (2026 notice)', hi: 'लिखित परीक्षा (2026 का विज्ञापन)' },
      value: {
        en: 'Two objective OMR papers. Each paper has 100 questions, 1 mark each, 100 marks, 90 minutes. 0.25 mark is cut for each wrong answer. The questions are of Matric (Class 10) standard.',
        hi: 'दो वस्तुनिष्ठ OMR पेपर। हर पेपर में 100 प्रश्न, हर प्रश्न 1 अंक, कुल 100 अंक, 90 मिनट। हर गलत उत्तर पर 0.25 अंक काटा जाएगा। प्रश्न मैट्रिक (कक्षा 10) स्तर के होते हैं।',
      },
      ref: { en: 'Advt. 01/2026, pages 4 and 5', hi: 'विज्ञापन 01/2026, पेज 4 और 5' },
      url: advt,
    },
    {
      label: { en: 'Paper II (2026 notice)', hi: 'पेपर II (2026 का विज्ञापन)' },
      value: {
        en: 'General Studies and Current Affairs 50, Mathematics and Quantitative Aptitude 30, Bihar General Knowledge 20. 100 questions, 100 marks, 90 minutes, same marking as Paper I.',
        hi: 'सामान्य अध्ययन एवं समसामयिक विषय 50, गणित एवं मात्रात्मक योग्यता 30, बिहार सामान्य ज्ञान 20। 100 प्रश्न, 100 अंक, 90 मिनट, अंकन पेपर I जैसा।',
      },
      ref: { en: 'Advt. 01/2026, pages 4 and 5', hi: 'विज्ञापन 01/2026, पेज 4 और 5' },
      url: advt,
    },
    {
      label: { en: 'Qualifying and merit (2026 notice)', hi: 'अर्हता और मेधा (2026 का विज्ञापन)' },
      value: {
        en: 'You need at least 30% in each paper separately to be called for the physical standards test; 3 times the posts in each category are called. The final merit list is made from the total written marks of both papers. Minimum for the final merit: unreserved 40%, BC 36.5%, EBC 34%, SC, ST and all women of reserved and unreserved categories 32%.',
        hi: 'शारीरिक मापदंड जाँच के लिए हर पेपर में अलग-अलग कम से कम 30% अंक चाहिए; हर कोटि में पदों के 3 गुना उम्मीदवार बुलाए जाते हैं। अंतिम मेधा सूची दोनों पेपर के कुल लिखित अंकों से बनती है। अंतिम मेधा के लिए न्यूनतम: अनारक्षित 40%, पिछड़ा वर्ग 36.5%, अत्यंत पिछड़ा वर्ग 34%, अनुसूचित जाति, जनजाति और आरक्षित व अनारक्षित कोटि की सभी महिलाएँ 32%।',
      },
      ref: { en: 'Advt. 01/2026, pages 5 and 7', hi: 'विज्ञापन 01/2026, पेज 5 और 7' },
      url: advt,
    },
    {
      label: { en: 'Stages (2026 notice)', hi: 'चरण (2026 का विज्ञापन)' },
      value: {
        en: 'Written exam, then the physical standards test (measurement only, no marks), then document verification. A medical test comes before appointment.',
        hi: 'लिखित परीक्षा, फिर शारीरिक मापदंड जाँच (केवल माप, कोई अंक नहीं), फिर प्रमाण पत्रों का सत्यापन। नियुक्ति से पहले चिकित्सा जाँच होती है।',
      },
      ref: { en: 'Advt. 01/2026, pages 5, 6 and 8', hi: 'विज्ञापन 01/2026, पेज 5, 6 और 8' },
      url: advt,
    },
    {
      label: { en: 'Posts (2026 notice)', hi: 'पद (2026 का विज्ञापन)' },
      value: {
        en: '83 posts: unreserved 34, EWS 8, SC 13, ST 1, EBC 15, BC 10, BC women 2. 29 posts are for women across these categories.',
        hi: '83 पद: अनारक्षित 34, EWS 8, अनुसूचित जाति 13, अनुसूचित जनजाति 1, अत्यंत पिछड़ा वर्ग 15, पिछड़ा वर्ग 10, पिछड़े वर्ग की महिलाएँ 2। इन कोटियों में 29 पद महिलाओं के लिए हैं।',
      },
      ref: { en: 'Advt. 01/2026, page 1', hi: 'विज्ञापन 01/2026, पेज 1' },
      url: advt,
    },
    {
      label: { en: 'Education and age (2026 notice)', hi: 'शिक्षा और आयु (2026 का विज्ञापन)' },
      value: {
        en: 'Intermediate (10+2) or equal. Age counted on 01-08-2026: minimum 18. Maximum: unreserved 25, BC and EBC men 27, BC and EBC women 28, SC and ST 30. Bihar government employees get 5 more years.',
        hi: 'इंटरमीडिएट (10+2) या समकक्ष। आयु 01-08-2026 को गिनी जाएगी: न्यूनतम 18 वर्ष। अधिकतम: अनारक्षित 25, पिछड़ा और अत्यंत पिछड़ा वर्ग के पुरुष 27, पिछड़ा और अत्यंत पिछड़ा वर्ग की महिलाएँ 28, अनुसूचित जाति और जनजाति 30 वर्ष। बिहार सरकार के कर्मियों को 5 वर्ष की और छूट।',
      },
      ref: { en: 'Advt. 01/2026, pages 2 and 8', hi: 'विज्ञापन 01/2026, पेज 2 और 8' },
      url: advt,
    },
    {
      label: { en: 'Height and chest (2026 notice)', hi: 'लंबाई और सीना (2026 का विज्ञापन)' },
      value: {
        en: 'Men: 165 cm (unreserved and BC), 160 cm (EBC, SC and ST). Women: 155 cm and at least 48 kg. Men\'s chest 81/86 cm, or 79/84 cm for SC and ST, with at least 5 cm expansion.',
        hi: 'पुरुष: 165 सेमी (अनारक्षित और पिछड़ा वर्ग), 160 सेमी (अत्यंत पिछड़ा वर्ग, अनुसूचित जाति और जनजाति)। महिला: 155 सेमी और कम से कम 48 किलो। पुरुषों का सीना 81/86 सेमी, अनुसूचित जाति और जनजाति के लिए 79/84 सेमी, कम से कम 5 सेमी फुलाव के साथ।',
      },
      ref: { en: 'Advt. 01/2026, page 2', hi: 'विज्ञापन 01/2026, पेज 2' },
      url: advt,
    },
    {
      label: { en: 'Dates and fee (2026 notice)', hi: 'तारीख़ें और शुल्क (2026 का विज्ञापन)' },
      value: {
        en: 'Online applications were open from 06-02-2026 to 05-03-2026. The fee was Rs 100 for all categories.',
        hi: 'ऑनलाइन आवेदन 06-02-2026 से 05-03-2026 तक खुले थे। शुल्क सभी कोटियों के लिए ₹100 था।',
      },
      ref: { en: 'Advt. 01/2026, pages 1 and 8', hi: 'विज्ञापन 01/2026, पेज 1 और 8' },
      url: advt,
    },
  ],
  pay: [
    {
      label: { en: 'Special Branch Constable', hi: 'विशेष शाखा सिपाही' },
      value: { en: 'Pay Level 3 (₹21,700 to ₹69,100)', hi: 'वेतन स्तर 3 (₹21,700 से ₹69,100)' },
      ref: { en: 'Advt. 01/2026, page 1', hi: 'विज्ञापन 01/2026, पेज 1' },
      url: advt,
    },
  ],
  syllabus: [
    {
      name: { en: 'Paper I', hi: 'पेपर I' },
      topics: {
        en: ['Reasoning and analytical ability', 'English grammar, comprehension and translation', 'Hindi grammar'],
        hi: ['तर्कशक्ति एवं विश्लेषणात्मक क्षमता', 'अंग्रेज़ी व्याकरण, बोध और अनुवाद', 'हिंदी व्याकरण'],
      },
    },
    {
      name: { en: 'Paper II', hi: 'पेपर II' },
      topics: {
        en: ['General studies and current affairs', 'Mathematics and quantitative aptitude', 'Bihar general knowledge'],
        hi: ['सामान्य अध्ययन एवं समसामयिक विषय', 'गणित एवं मात्रात्मक योग्यता', 'बिहार सामान्य ज्ञान'],
      },
    },
  ],
  syllabusSource: { name: 'CSBC Bihar, Advt. No. 01/2026, pages 4 and 5', url: advt },
  intro: {
    en: [
      'Bihar Police Special Branch Constable (General Duty Close Cadre) is a separate recruitment from the main Bihar Police Constable exam. The Central Selection Board of Constable (CSBC), Bihar runs it. Its notice, Advt. No. 01/2026, was for 83 posts at pay Level 3.',
      'The written exam has two papers of 100 one-mark questions each, 90 minutes each, with 0.25 mark cut for a wrong answer. The final merit list comes from the written marks of both papers. The mock tests on this site follow Paper I: reasoning 50, English 30 and Hindi 20.',
    ],
    hi: [
      'बिहार पुलिस विशेष शाखा सिपाही (सामान्य कर्तव्य बंद संवर्ग) की भर्ती मुख्य बिहार पुलिस सिपाही परीक्षा से अलग है। इसे केन्द्रीय चयन पर्षद (सिपाही भर्ती), बिहार (CSBC) कराता है। इसका विज्ञापन, संख्या 01/2026, वेतन स्तर 3 के 83 पदों के लिए था।',
      'लिखित परीक्षा में दो पेपर हैं, हर पेपर में 1-1 अंक के 100 प्रश्न और 90 मिनट, और गलत उत्तर पर 0.25 अंक कटता है। अंतिम मेधा सूची दोनों पेपर के लिखित अंकों से बनती है। इस साइट के मॉक टेस्ट पेपर I पर आधारित हैं: तर्कशक्ति 50, अंग्रेज़ी 30 और हिंदी 20।',
    ],
  },
  prepTips: {
    en: [
      'Reasoning is half of Paper I (50 of 100 questions), so practise it every day.',
      'A wrong answer costs 0.25 mark, so skip questions you cannot narrow down.',
      'You need at least 30% in each paper separately, so do not leave Hindi grammar or Bihar GK weak.',
      'Learn Bihar facts with the Bihar GK sets: Bihar General Knowledge is 20 questions in Paper II.',
    ],
    hi: [
      'तर्कशक्ति पेपर I का आधा हिस्सा है (100 में से 50 प्रश्न), इसलिए इसका रोज़ अभ्यास करें।',
      'गलत उत्तर पर 0.25 अंक कटता है, इसलिए जिन प्रश्नों में अंदाज़ा भी न लगे, उन्हें छोड़ दें।',
      'हर पेपर में अलग-अलग कम से कम 30% अंक चाहिए, इसलिए हिंदी व्याकरण या बिहार GK को कमज़ोर न छोड़ें।',
      'बिहार GK सेट से बिहार के तथ्य याद करें: पेपर II में बिहार सामान्य ज्ञान के 20 प्रश्न हैं।',
    ],
  },
};
