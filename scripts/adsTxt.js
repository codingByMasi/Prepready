// Builds ads.txt for Google AdSense from the publisher id in src/config.js, or nothing when there is no id yet.

// Google's own line format: "google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0".
export const PUBLISHER_ID = /^pub-\d{16}$/;

export function buildAdsTxt(publisherId) {
  if (!publisherId) return null;
  if (!PUBLISHER_ID.test(publisherId)) throw new Error(`ads.publisherId must look like pub- and 16 digits, got "${publisherId}"`);
  return `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`;
}
