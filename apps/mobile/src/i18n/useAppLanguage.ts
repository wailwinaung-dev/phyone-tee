import { useTranslation } from 'react-i18next';

export function useAppLanguage(): 'en' | 'my' {
  const { i18n } = useTranslation();
  return i18n.resolvedLanguage === 'my' ? 'my' : 'en';
}
