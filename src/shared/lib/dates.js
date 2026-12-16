// Shows a YYYY-MM-DD date in a short, readable form for the page language.
export function showDate(iso, lang) {
  const [y, m, d] = iso.split('-').map(Number);
  const months = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  };
  return `${d} ${(months[lang] || months.en)[m - 1]} ${y}`;
}
