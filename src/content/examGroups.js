// Exam groups and Indian states, so the home page can list many exams in short groups (central first, then each state).
export const examGroups = [
  { id: 'railway', name: { en: 'Railway exams', hi: 'रेलवे परीक्षाएँ' } },
  { id: 'ssc', name: { en: 'SSC exams', hi: 'SSC परीक्षाएँ' } },
  { id: 'banking', name: { en: 'Banking exams', hi: 'बैंकिंग परीक्षाएँ' } },
  { id: 'defence', name: { en: 'Defence exams', hi: 'रक्षा परीक्षाएँ' } },
  { id: 'teaching', name: { en: 'Teaching exams', hi: 'शिक्षक परीक्षाएँ' } },
  { id: 'upsc', name: { en: 'UPSC exams', hi: 'UPSC परीक्षाएँ' } },
  { id: 'state', name: { en: 'State exams', hi: 'राज्य परीक्षाएँ' } },
];

export const states = [
  ['andhra-pradesh', 'Andhra Pradesh', 'आंध्र प्रदेश'], ['arunachal-pradesh', 'Arunachal Pradesh', 'अरुणाचल प्रदेश'],
  ['assam', 'Assam', 'असम'], ['bihar', 'Bihar', 'बिहार'], ['chhattisgarh', 'Chhattisgarh', 'छत्तीसगढ़'], ['goa', 'Goa', 'गोवा'],
  ['gujarat', 'Gujarat', 'गुजरात'], ['haryana', 'Haryana', 'हरियाणा'], ['himachal-pradesh', 'Himachal Pradesh', 'हिमाचल प्रदेश'],
  ['jharkhand', 'Jharkhand', 'झारखंड'], ['karnataka', 'Karnataka', 'कर्नाटक'], ['kerala', 'Kerala', 'केरल'],
  ['madhya-pradesh', 'Madhya Pradesh', 'मध्य प्रदेश'], ['maharashtra', 'Maharashtra', 'महाराष्ट्र'], ['manipur', 'Manipur', 'मणिपुर'],
  ['meghalaya', 'Meghalaya', 'मेघालय'], ['mizoram', 'Mizoram', 'मिज़ोरम'], ['nagaland', 'Nagaland', 'नागालैंड'], ['odisha', 'Odisha', 'ओडिशा'],
  ['punjab', 'Punjab', 'पंजाब'], ['rajasthan', 'Rajasthan', 'राजस्थान'], ['sikkim', 'Sikkim', 'सिक्किम'], ['tamil-nadu', 'Tamil Nadu', 'तमिलनाडु'],
  ['telangana', 'Telangana', 'तेलंगाना'], ['tripura', 'Tripura', 'त्रिपुरा'], ['uttar-pradesh', 'Uttar Pradesh', 'उत्तर प्रदेश'],
  ['uttarakhand', 'Uttarakhand', 'उत्तराखंड'], ['west-bengal', 'West Bengal', 'पश्चिम बंगाल'],
  ['andaman-and-nicobar', 'Andaman and Nicobar Islands', 'अंडमान और निकोबार द्वीपसमूह'], ['chandigarh', 'Chandigarh', 'चंडीगढ़'],
  ['dadra-nagar-haveli-daman-diu', 'Dadra and Nagar Haveli and Daman and Diu', 'दादरा और नगर हवेली और दमन और दीव'],
  ['delhi', 'Delhi', 'दिल्ली'], ['jammu-and-kashmir', 'Jammu and Kashmir', 'जम्मू और कश्मीर'], ['ladakh', 'Ladakh', 'लद्दाख'],
  ['lakshadweep', 'Lakshadweep', 'लक्षद्वीप'], ['puducherry', 'Puducherry', 'पुडुचेरी'],
].map(([id, en, hi]) => ({ id, name: { en, hi } }));

export const groupById = (id) => examGroups.find((g) => g.id === id);
export const stateById = (id) => states.find((s) => s.id === id);

// The exams whose practice sets also serve this exam (its own id first).
export const poolOf = (e) => [e.id, ...(e.setsFrom || [])];
