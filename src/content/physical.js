// Loads the SSC GD physical standards (height, chest, race) for each country (build time only).
const files = import.meta.glob('./physical/*.json', { eager: true, import: 'default' });

export const genders = ['male', 'female'];
export const raceRegions = ['other', 'ladakh'];

export const physicalFor = (country) => files[`./physical/${country}.json`] || null;
