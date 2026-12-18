// Browser: reads this page's data block and wakes up the HTML that was written at build time.
import { hydrateRoot, createRoot } from 'react-dom/client';
import { App } from './app/App.jsx';
import './styles/main.css';
import './styles/dates.css';
import './styles/home.css';
import './styles/eligibility.css';
import './styles/tools.css';
import './styles/physical.css';
import './styles/marks.css';
import './styles/science.css';
import './styles/notes.css';
import './styles/search.css';
import './styles/offline.css';
import './styles/examscreen.css';
import { registerServiceWorker } from './shared/lib/offlineClient.js';
import './styles/currentAffairs.css';
import './styles/studyPlan.css';
import './styles/pet.css';

const block = document.getElementById('page-data');
const root = document.getElementById('root');
if (block && root) {
  const { route, data } = JSON.parse(block.textContent);
  if (root.firstElementChild) hydrateRoot(root, <App route={route} data={data} />);
  else createRoot(root).render(<App route={route} data={data} />);
}

// Offline copies only in the real site, never in "npm run dev" (a stale copy there would hide code changes).
registerServiceWorker({ enabled: import.meta.env.PROD });
