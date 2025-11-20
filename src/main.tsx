import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LinksProvider } from './contexts/linksContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LinksProvider>
      <App />
    </LinksProvider>
  </StrictMode>,
);
