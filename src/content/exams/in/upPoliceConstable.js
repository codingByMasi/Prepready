// Exam pack: UP Police Constable (Civil Police) written exam, from the UPPRPB notices we could read.
const notice2023 = 'https://uppbpb.gov.in/FilesUploaded/DirectRecruitement/Constable-Vigyapti-2023cf266aaa-aa8a-471c-beab-35d72d47100f.pdf';
const notices = 'https://uppbpb.gov.in/Home/Notice';
const amendment2025 = 'https://uppbpb.gov.in/FilesUploaded/RecruitmentRules/CONST%20NIYAMAWALI%2031-12-2025ecbbc37d-b2d3-4c72-b73d-ef9347b82168.pdf';
const notice2026 = 'https://uppbpb.gov.in/FilesUploaded/Notice/Notice_Constable_2026eb1b9005-fc79-4111-bc25-4b935dc60727.pdf';

export default {
  id: 'up-police-constable',
  country: 'in',
  group: 'state',
  state: 'uttar-pradesh',
  name: { en: 'UP Police Constable', hi: 'UP पुलिस कांस्टेबल' },
  fullName: { en: 'Uttar Pradesh Police Constable (Civil Police), written exam by UPPRPB', hi: 'उत्तर प्रदेश पुलिस आरक्षी (नागरिक पुलिस), UPPRPB की लिखित परीक्षा' },
  // Per-subject question counts and negative marking could not be read in an official notice, so there is no mock test or marks calculator.
  patternConfirmed: false,
  minutes: 120,
  marksPerQuestion: 2,
  totalQuestions: 150,
  totalMarks: 300,
  negative: { value: null, label: { en: 'negative marking not confirmed', hi: 'नेगेटिव मार्किंग की पुष्टि नहीं' } },
  sections: [
    { subject: 'awareness', name: { en: 'General Knowledge', hi: 'सामान्य ज्ञान' }, questions: null },
    { subject: 'hindi', name: { en: 'General Hindi', hi: 'सामान्य हिंदी' }, questions: null },
    { subject: 'maths', name: { en: 'Numerical and Mental Ability', hi: 'संख्यात्मक एवं मानसिक योग्यता' }, questions: null },
    { subject: 'reasoning', name: { en: 'Mental Aptitude, IQ and Reasoning Ability', hi: 'मानसिक अभिरुचि, बुद्धिलब्धि और तार्किक क्षमता' }, questions: null },
  ],
  source: { name: 'UPPRPB, Constable Civil Police direct recruitment 2023 notice (60,244 posts), section 4 and syllabus', url: notice2023 },
  official: { name: { en: 'UP Police Recruitment and Promotion Board, uppbpb.gov.in', hi: 'उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड, uppbpb.gov.in' }, url: 'https://uppbpb.gov.in/' },
  lastChecked: '2026-12-18',
  facts: [
    {
      label: { en: 'Written exam', hi: 'लिखित परीक्षा' },
      value: { en: '150 questions, 300 marks, 2 hours, in four subjects (2023 notice)', hi: '150 प्रश्न, 300 अंक, 2 घंटे, चार विषयों में (2023 की विज्ञप्ति)' },
      ref: { en: '2023 notice, section 4, written examination paragraph', hi: '2023 की विज्ञप्ति, खंड 4, लिखित परीक्षा वाला पैरा' },
      url: notice2023,
    },
    {
      label: { en: 'Age (2023 notice)', hi: 'आयु (2023 की विज्ञप्ति)' },
      value: { en: 'Men 18 to 22 years and women 18 to 25 years on 01.07.2023. Each new notice sets its own date and limits.', hi: '01.07.2023 को पुरुष 18 से 22 वर्ष और महिला 18 से 25 वर्ष। हर नई विज्ञप्ति अपनी तारीख़ और सीमा तय करती है।' },
      ref: { en: '2023 notice, para 3.4', hi: '2023 की विज्ञप्ति, पैरा 3.4' },
      url: notice2023,
    },
    {
      label: { en: 'Race (2023 notice)', hi: 'दौड़ (2023 की विज्ञप्ति)' },
      value: { en: 'Men 4.8 km in 25 minutes, women 2.4 km in 14 minutes.', hi: 'पुरुष 4.8 किमी 25 मिनट में, महिला 2.4 किमी 14 मिनट में।' },
      ref: { en: '2023 notice, physical efficiency test paragraph', hi: '2023 की विज्ञप्ति, शारीरिक दक्षता परीक्षा वाला पैरा' },
      url: notice2023,
    },
    {
      label: { en: 'Selection stages (2025 recruitment)', hi: 'चयन के चरण (भर्ती 2025)' },
      value: { en: 'Written exam (held on 8, 9 and 10 June 2026), then document check and physical standard test, then the race, then the final selection list (14.10.2026).', hi: 'लिखित परीक्षा (8, 9 और 10 जून 2026 को हुई), फिर दस्तावेज़ जाँच और शारीरिक मानक परीक्षा, फिर दौड़, फिर अंतिम चयन सूची (14.10.2026)।' },
      ref: { en: 'UPPRPB notices page: notices of 31.07.2026, 10.08.2026, 23.09.2026 and 14.10.2026', hi: 'UPPRPB सूचना पेज: 31.07.2026, 10.08.2026, 23.09.2026 और 14.10.2026 की सूचनाएँ' },
      url: notices,
    },
    {
      label: { en: 'Rules changed in December 2025', hi: 'दिसंबर 2025 में नियम बदले' },
      value: { en: 'The board has published the UP Police Constable and Head Constable Service (Fourth Amendment) Rules, 2025, dated 31.12.2025. New rules can change the exam, age or physical standards, so the 2023 details on this page may not apply to the next recruitment.', hi: 'बोर्ड ने उत्तर प्रदेश पुलिस आरक्षी और मुख्य आरक्षी सेवा (चतुर्थ संशोधन) नियमावली, 2025 प्रकाशित की है, दिनांक 31.12.2025। नए नियम परीक्षा, आयु या शारीरिक मानक बदल सकते हैं, इसलिए इस पेज पर 2023 की जानकारी अगली भर्ती पर लागू न भी हो।' },
      ref: { en: 'UPPRPB recruitment rules list, rules of 31.12.2025 (scanned file)', hi: 'UPPRPB भर्ती नियमावली सूची, 31.12.2025 की नियमावली (स्कैन फ़ाइल)' },
      url: amendment2025,
    },
    {
      label: { en: 'Constable recruitment 2026', hi: 'आरक्षी भर्ती 2026' },
      value: { en: 'On 10.12.2026 the board posted a notice on direct recruitment of constables and equivalent posts, 2026. Check it on the board site for the new pattern, age and posts before you rely on this page.', hi: '10.12.2026 को बोर्ड ने आरक्षी और समकक्ष पदों की सीधी भर्ती 2026 पर सूचना जारी की। इस पेज पर भरोसा करने से पहले नया पैटर्न, आयु और पद बोर्ड की वेबसाइट पर देख लें।' },
      ref: { en: 'UPPRPB notices page, notice of 10.12.2026 (scanned file)', hi: 'UPPRPB सूचना पेज, 10.12.2026 की सूचना (स्कैन फ़ाइल)' },
      url: notice2026,
    },
  ],
  notConfirmed: {
    en: [
      'How many questions each subject has, and whether a wrong answer loses marks: the scanned notice could not be read clearly here.',
      'Education needed, and height and chest limits.',
      'What the Fourth Amendment Rules of 31.12.2025 and the constable recruitment 2026 notice of 10.12.2026 change: both are scanned images on the board site that we could not read.',
    ],
    hi: [
      'हर विषय में कितने प्रश्न हैं, और गलत उत्तर पर अंक कटते हैं या नहीं: स्कैन की गई विज्ञप्ति यहाँ साफ़ नहीं पढ़ी जा सकी।',
      'ज़रूरी शिक्षा, और लंबाई और सीने की सीमा।',
      '31.12.2025 की चतुर्थ संशोधन नियमावली और 10.12.2026 की आरक्षी भर्ती 2026 वाली सूचना क्या बदलती हैं: दोनों बोर्ड की वेबसाइट पर स्कैन की गई तस्वीरें हैं जिन्हें हम पढ़ नहीं पाए।',
    ],
  },
  intro: {
    en: [
      'UP Police Constable is the Uttar Pradesh exam for constables in the state civil police. The UP Police Recruitment and Promotion Board (UPPRPB) runs it. The last full notice we could read, from 2023, was for 60,244 posts.',
      'The written exam has four subjects: General Knowledge, General Hindi, Numerical and Mental Ability, and Mental Aptitude, IQ and Reasoning. Those who pass go on to a document check, a height and chest test, and a race.',
    ],
    hi: [
      'UP पुलिस कांस्टेबल उत्तर प्रदेश की नागरिक पुलिस में आरक्षी (कांस्टेबल) की भर्ती परीक्षा है। इसे उत्तर प्रदेश पुलिस भर्ती एवं प्रोन्नति बोर्ड (UPPRPB) कराता है। जो आख़िरी पूरी विज्ञप्ति हम पढ़ पाए, वह 2023 की थी और 60,244 पदों के लिए थी।',
      'लिखित परीक्षा में चार विषय हैं: सामान्य ज्ञान, सामान्य हिंदी, संख्यात्मक एवं मानसिक योग्यता, और मानसिक अभिरुचि, बुद्धिलब्धि और तार्किक क्षमता। पास होने वाले उम्मीदवार दस्तावेज़ जाँच, लंबाई और सीने की जाँच और दौड़ तक जाते हैं।',
    ],
  },
  prepTips: {
    en: [
      'General Hindi is a full subject here: practise पर्यायवाची, विलोम and लिंग-वचन sets every week.',
      'Learn Uttar Pradesh facts (districts, rivers, symbols, festivals) with the two UP GK sets, along with national GK.',
      'The maths topics in the notice include percentage, ratio, interest, profit and loss, average, time and work, time and distance and mensuration.',
      'Start running early: the race is 4.8 km in 25 minutes for men and 2.4 km in 14 minutes for women in the 2023 notice.',
    ],
    hi: [
      'यहाँ सामान्य हिंदी पूरा विषय है: हर हफ़्ते पर्यायवाची, विलोम और लिंग-वचन के सेट करें।',
      'राष्ट्रीय GK के साथ दो UP GK सेट से उत्तर प्रदेश के तथ्य (ज़िले, नदियाँ, प्रतीक, त्योहार) याद करें।',
      'विज्ञप्ति के गणित विषयों में प्रतिशत, अनुपात, ब्याज, लाभ-हानि, औसत, समय और कार्य, समय और दूरी और क्षेत्रमिति शामिल हैं।',
      'दौड़ की तैयारी जल्दी शुरू करें: 2023 की विज्ञप्ति में पुरुषों के लिए 4.8 किमी 25 मिनट में और महिलाओं के लिए 2.4 किमी 14 मिनट में।',
    ],
  },
};
