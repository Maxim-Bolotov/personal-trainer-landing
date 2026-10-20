import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Используется только на этапе сборки (scripts/prerender.mjs):
// рендерит разметку лендинга в строку, чтобы поисковики видели текст
// уже в исходном HTML, а не после выполнения JS.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
