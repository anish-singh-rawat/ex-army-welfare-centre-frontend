import React, { createContext, useContext, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { en, hi, TranslationKey } from '../constants/i18n';

type Lang = 'en' | 'hi';

interface I18nState {
  lang: Lang;
  t: (key: TranslationKey) => string;
  setLang: (lang: Lang) => void;
}

const I18nContext = createContext<I18nState | undefined>(undefined);
const dict = { en, hi };

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('hi');

  React.useEffect(() => {
    AsyncStorage.getItem('eawc_lang').then((value) => {
      if (value === 'en' || value === 'hi') setLangState(value);
    });
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    AsyncStorage.setItem('eawc_lang', next);
  };

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (key: TranslationKey) => dict[lang][key] || en[key],
    }),
    [lang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
