import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Missing AI² Companion side panel root.');
}

createRoot(root).render(
  <StrictMode>
    <main>
      <h1>AI² Companion</h1>
      <p>Chat analysis is unavailable in this build.</p>
    </main>
  </StrictMode>,
);
