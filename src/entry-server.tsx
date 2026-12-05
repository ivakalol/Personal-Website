import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { structuredData } from './lib/structuredData';

/** Build-time only: renders the full page to HTML so search engines and link previews see content. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
