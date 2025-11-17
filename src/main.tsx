import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import App from './App';
import './index.css';

// Root component to handle language persistence and text direction
const Root: React.FC = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadLanguage = async () => {
      try {
        // Load saved language from localStorage or default to English
        const savedLang = localStorage.getItem('appLanguage');
        const lang = savedLang || i18n.language || 'en';

        await i18n.changeLanguage(lang);

        // Set initial HTML direction and language attributes
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;

        // Update direction + persist when language changes
        const onLanguageChanged = (lng: string) => {
          document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
          document.documentElement.lang = lng;
          localStorage.setItem('appLanguage', lng);
        };

        i18n.on('languageChanged', onLanguageChanged);

        if (isMounted) setReady(true);

        // Cleanup listener on unmount
        return () => {
          i18n.off('languageChanged', onLanguageChanged);
          isMounted = false;
        };
      } catch (error) {
        console.error('Error loading language:', error);
        if (isMounted) setReady(true);
      }
    };

    loadLanguage();
  }, []);

  if (!ready) return null; // you can render a <LoadingScreen /> if you prefer

  return (
    <I18nextProvider i18n={i18n}>
      <App />
    </I18nextProvider>
  );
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
