// Place for an advert. Shows nothing while ads are switched off in src/config.js.
import { config } from '../../config.js';

export function AdSlot({ name }) {
  if (!config.ads.enabled || !config.ads.publisherId) return null;
  return <div className="ad-slot" data-ad-slot={name} aria-hidden="true" />;
}
