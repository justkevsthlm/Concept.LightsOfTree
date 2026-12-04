import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ChristmasScene from './scene/ChristmasScene';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Missing #root element.');
}

createRoot(rootElement).render(
  <StrictMode>
    <ChristmasScene />
  </StrictMode>,
);
