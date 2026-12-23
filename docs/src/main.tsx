import { KamiProvider } from '@nmeowt/kami-ui';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import './index.css';
import { useDocsLocale } from './locale.ts';

function Root() {
  return (
    <KamiProvider locale={useDocsLocale()}>
      <App />
    </KamiProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
