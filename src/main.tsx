import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastProvider } from '@shared/core/hooks/useToast';
import App from './App';
import { StudyProvider } from './state/StudyContext';
import './styles.css';
import './styles-self-study.css';
import './styles-clean.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <StudyProvider>
        <App />
      </StudyProvider>
    </ToastProvider>
  </StrictMode>,
);