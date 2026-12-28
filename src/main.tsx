import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import '@fontsource/exo-2/700.css';
import '@fontsource/exo-2/800.css';
import '@fontsource/golos-text/400.css';
import '@fontsource/golos-text/500.css';
import '@fontsource/golos-text/600.css';

import './styles/global.css';
import App from './App.tsx';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('В HTML отсутствует #root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// В сборке HTML уже создан при предрендеринге, в режиме разработки корень пуст.
if (rootElement.firstElementChild) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
