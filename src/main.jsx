import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ChristmasScene from './scene/ChristmasScene';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChristmasScene />
  </StrictMode>,
);
