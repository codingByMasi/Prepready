// Loads the age and eligibility rules for each country (build time only).
const files = import.meta.glob('./eligibility/*.json', { eager: true, import: 'default' });

export const categories = ['UR', 'EWS', 'OBC', 'SC', 'ST'];
export const qualifications = ['below10', '10th', 'iti', '12th', 'graduate'];

export const eligibilityFor = (country) => files[`./eligibility/${country}.json`] || null;
