// Exam pack: IBPS RRB Officer Scale I preliminary exam; ibps.in could not be read, so the pattern is from SATHEE (IIT Kanpur) and negative marking is not confirmed.
const pattern = 'https://ibps.iitk.ac.in/sathee-bank-exam/bank-exams/ibps-rrb-officer-scale-i-ii-and-iii/ibps-details/exam-pattern';

export default {
  id: 'ibps-rrb-officer-scale-1',
  country: 'in',
  group: 'banking',
  name: { en: 'IBPS RRB Officer Scale I (PO)', hi: 'IBPS RRB ऑफ़िसर स्केल I (PO)' },
  fullName: { en: 'IBPS Regional Rural Banks, Officer Scale I, preliminary exam', hi: 'IBPS क्षेत्रीय ग्रामीण बैंक, अधिकारी स्केल I, प्रारंभिक परीक्षा' },
  // The SATHEE page for this post does not mention negative marking, so there is no mock test until it is confirmed.
  patternConfirmed: false,
  minutes: 45,
  marksPerQuestion: 1,
  negative: { value: null, label: { en: 'negative marking not confirmed', hi: 'नेगेटिव मार्किंग की पुष्टि नहीं' } },
  sections: [
    { subject: 'reasoning', name: { en: 'Reasoning', hi: 'तर्कशक्ति (Reasoning)' }, questions: 40 },
    { subject: 'maths', name: { en: 'Quantitative Aptitude', hi: 'संख्यात्मक अभियोग्यता (Quantitative Aptitude)' }, questions: 40 },
  ],
  setsFrom: ['ssc-gd', 'rrb-ntpc'],
  source: { name: 'SATHEE (IIT Kanpur), IBPS RRB Officer Scale I, II and III exam pattern, based on the IBPS RRB notice of 2025', url: pattern },
  official: { name: { en: 'Institute of Banking Personnel Selection, ibps.in', hi: 'बैंकिंग कार्मिक चयन संस्थान (IBPS), ibps.in' }, url: 'https://www.ibps.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Preliminary exam', hi: 'प्रारंभिक परीक्षा' },
      value: { en: '80 questions, 80 marks, 45 minutes: Reasoning 40 (25 minutes) and Quantitative Aptitude 40 (20 minutes). You must clear the minimum cut-off in both tests.', hi: '80 प्रश्न, 80 अंक, 45 मिनट: रीज़निंग 40 (25 मिनट) और संख्यात्मक अभियोग्यता 40 (20 मिनट)। दोनों भागों में न्यूनतम कट-ऑफ़ पार करना ज़रूरी है।' },
      ref: { en: 'SATHEE page, Officer Scale-I preliminary exam', hi: 'SATHEE पेज, अधिकारी स्केल-I प्रारंभिक परीक्षा' },
      url: pattern,
    },
    {
      label: { en: 'Main exam', hi: 'मुख्य परीक्षा' },
      value: { en: '200 questions, 200 marks, 120 minutes: Reasoning (50 marks), Computer Knowledge (20), General Awareness (40), English or Hindi Language (40, you choose one) and Quantitative Aptitude (50).', hi: '200 प्रश्न, 200 अंक, 120 मिनट: रीज़निंग (50 अंक), कंप्यूटर ज्ञान (20), सामान्य जागरूकता (40), अंग्रेज़ी या हिंदी भाषा (40, एक चुनें) और संख्यात्मक अभियोग्यता (50)।' },
      ref: { en: 'SATHEE page, Officer Scale-I main exam', hi: 'SATHEE पेज, अधिकारी स्केल-I मुख्य परीक्षा' },
      url: pattern,
    },
    {
      label: { en: 'Newer round', hi: 'नई भर्ती' },
      value: { en: 'The IBPS home page lists CRP RRBs-XV (online exam call letters posted 15.12.2026). Check its notice for the current rules.', hi: 'IBPS के होम पेज पर CRP RRBs-XV दिखता है (ऑनलाइन परीक्षा कॉल लेटर 15.12.2026 को)। मौजूदा नियमों के लिए उसकी विज्ञप्ति देखें।' },
      ref: { en: 'ibps.in home page, regional rural bank news', hi: 'ibps.in होम पेज, क्षेत्रीय ग्रामीण बैंक की सूचनाएँ' },
      url: 'https://www.ibps.in/',
    },
  ],
  notConfirmed: {
    en: [
      'Whether a wrong answer loses marks in this exam: the SATHEE page for Officer Scale I does not say, and ibps.in did not open for us.',
      'The interview for Officer Scale I (marks and weightage), age limits and education: not given on the page we could read.',
      'Any change in the CRP RRBs-XV notice.',
    ],
    hi: [
      'इस परीक्षा में गलत उत्तर पर अंक कटते हैं या नहीं: अधिकारी स्केल I के SATHEE पेज पर यह नहीं लिखा, और ibps.in हमारे लिए नहीं खुली।',
      'अधिकारी स्केल I का इंटरव्यू (अंक और भार), आयु सीमा और शिक्षा: जो पेज हम पढ़ पाए, उस पर नहीं दिए गए।',
      'CRP RRBs-XV की विज्ञप्ति में कोई बदलाव।',
    ],
  },
  intro: {
    en: [
      'IBPS RRB Officer Scale I (often called RRB PO) is the exam for Officer Scale I posts in Regional Rural Banks, run by IBPS. The preliminary exam has 80 questions for 80 marks in 45 minutes: Reasoning 40 and Quantitative Aptitude 40.',
      'The main exam adds Computer Knowledge, General Awareness and a language paper in English or Hindi. We could not confirm the negative marking rule for this post, so this guide has no mock test yet.',
    ],
    hi: [
      'IBPS RRB ऑफ़िसर स्केल I (जिसे अक्सर RRB PO कहते हैं) क्षेत्रीय ग्रामीण बैंकों में अधिकारी स्केल I पदों की परीक्षा है, जिसे IBPS कराता है। प्रारंभिक परीक्षा में 45 मिनट में 80 अंक के 80 प्रश्न होते हैं: रीज़निंग 40 और संख्यात्मक अभियोग्यता 40।',
      'मुख्य परीक्षा में कंप्यूटर ज्ञान, सामान्य जागरूकता और अंग्रेज़ी या हिंदी का भाषा पेपर भी है। इस पद की नेगेटिव मार्किंग की पुष्टि हम नहीं कर पाए, इसलिए इस गाइड में अभी मॉक टेस्ट नहीं है।',
    ],
  },
  prepTips: {
    en: [
      'Only reasoning and maths are in the prelims: practise puzzles, seating arrangement and data interpretation sets often.',
      'Speed matters: 80 questions in 45 minutes leaves about 34 seconds a question.',
      'Until the marking rule is confirmed, attempt only the questions you are fairly sure of.',
    ],
    hi: [
      'प्रारंभिक परीक्षा में सिर्फ़ रीज़निंग और गणित हैं: पहेली, बैठने की व्यवस्था और डेटा इंटरप्रिटेशन के सेट अक्सर करें।',
      'रफ़्तार ज़रूरी है: 45 मिनट में 80 प्रश्न, यानी लगभग 34 सेकंड प्रति प्रश्न।',
      'जब तक अंक काटने के नियम की पुष्टि न हो, सिर्फ़ उन्हीं प्रश्नों को करें जिन पर आपको काफ़ी भरोसा हो।',
    ],
  },
};
