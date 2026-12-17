// Loads each country's official marking rules, qualifying marks and last cut-offs (build time only).
const files = import.meta.glob('./marking/*.json', { eager: true, import: 'default' });

export const markCategories = ['UR', 'EWS', 'OBC', 'SC', 'ST', 'ESM'];

export const markingFor = (country) => files[`./marking/${country}.json`] || null;
