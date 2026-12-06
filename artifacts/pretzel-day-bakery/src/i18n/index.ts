import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from './locales/en';
import fr from './locales/fr';
import ar from './locales/ar';
import menuFr from './menu/fr';
import menuAr from './menu/ar';

const LANG_KEY = 'pretzel-day-lang';

// One-time migration from the template's old storage key so returning
// visitors keep their language choice.
try {
  const legacy = window.localStorage.getItem('kanz-lang');
  if (legacy !== null) {
    if (window.localStorage.getItem(LANG_KEY) === null) window.localStorage.setItem(LANG_KEY, legacy);
    window.localStorage.removeItem('kanz-lang');
  }
} catch {
  /* storage unavailable — detector falls back to navigator */
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en, menu: {} },
      fr: { translation: fr, menu: menuFr },
      ar: { translation: ar, menu: menuAr },
    },
    fallbackLng: 'en',
    ns: ['translation', 'menu'],
    defaultNS: 'translation',
    supportedLngs: ['en', 'fr', 'ar'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: LANG_KEY,
    },
  });

export default i18n;
