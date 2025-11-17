import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// --- 1. Try to use react-native-localize when available
let RNLocalize: {
  findBestAvailableLanguage: (
    locales: readonly string[]
  ) => { languageTag: string; isRTL: boolean } | null;
};

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  RNLocalize = require('react-native-localize');
} catch {
  // fallback for web
  RNLocalize = {
    findBestAvailableLanguage: (supported: readonly string[]) => {
      if (typeof navigator === 'undefined' || !navigator.language) return null;
      const lang = navigator.language.split('-')[0];
      return supported.includes(lang) ? { languageTag: lang, isRTL: false } : null;
    },
  };
}

// --- 2. Import language JSON files
import en from './locales/en.json';
import so from './locales/so.json';
import ar from './locales/ar.json';

// --- 3. Define resources
const resources = {
  en: { translation: en },
  so: { translation: so },
  ar: { translation: ar },
} as const;

// --- 4. Detect saved or system language
const fallback = { languageTag: 'en', isRTL: false };
const savedLang = typeof localStorage !== 'undefined' ? localStorage.getItem('appLanguage') : null;
const bestMatch =
  savedLang && Object.keys(resources).includes(savedLang)
    ? { languageTag: savedLang, isRTL: savedLang === 'ar' }
    : RNLocalize.findBestAvailableLanguage(Object.keys(resources)) || fallback;

// --- 5. Initialize i18next
i18n
  .use(initReactI18next)
  .init({
    compatibilityJSON: 'v4',
    resources,
    lng: bestMatch.languageTag,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    returnEmptyString: false, // optional: prevent empty translations from showing blank
  });

// --- 6. Sync RTL/LTR on init
if (typeof document !== 'undefined') {
  document.documentElement.dir = bestMatch.isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = bestMatch.languageTag;
}

export default i18n;
