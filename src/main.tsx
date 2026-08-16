import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Gracefully fade out and remove initial fast-paint opening ribbon preloader
setTimeout(() => {
  const initialLoader = document.getElementById('initial-opening-loader');
  if (initialLoader) {
    initialLoader.style.opacity = '0';
    initialLoader.style.pointerEvents = 'none';
    setTimeout(() => {
      initialLoader.remove();
    }, 600);
  }
}, 400);

