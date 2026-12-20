import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import my from './locales/my.json';

const languageKey = 'app-language';

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    my: { translation: my }
  },
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'my'],
  interpolation: { escapeValue: false }
});

export async function restoreLanguage() {
  try {
    const saved = await AsyncStorage.getItem(languageKey);
    if (saved === 'en' || saved === 'my') {
      await i18n.changeLanguage(saved);
    }
  } catch (error) {
    console.warn('Could not restore language preference', error);
  }
}

export async function setAppLanguage(language: 'en' | 'my') {
  await i18n.changeLanguage(language);
  try {
    await AsyncStorage.setItem(languageKey, language);
  } catch (error) {
    console.warn('Could not save language preference', error);
  }
}

export default i18n;
