import { createRoot } from 'react-dom/client';

import App from './App';

import './i18n';
// Self-hosted fonts (bundled by Vite; no request to Google Fonts)
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/cairo';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
