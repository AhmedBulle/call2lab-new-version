import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// Root component without i18n
const Root: React.FC = () => {
  return <App />;
};

// Mount app
const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <React.StrictMode>
      <Root />
    </React.StrictMode>
  );
}
