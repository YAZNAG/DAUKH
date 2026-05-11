import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { translations, TranslationKey } from "@/lib/translations";

type Language = 'fr' | 'ar';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: () => 'ltr' | 'rtl';
  t: (key: TranslationKey) => string;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: 'fr',
      setLanguage: (lang: Language) => {
        // Set cookie for server-side access
        if (typeof document !== 'undefined') {
          document.cookie = `lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
        }
        set({ language: lang });
      },
      dir: () => (get().language === 'ar' ? 'rtl' : 'ltr'),
      t: (key: TranslationKey) => {
        const lang = get().language;
        const currentTranslations = translations[lang] || translations['fr'];
        return (currentTranslations as any)[key] || (translations['fr'] as any)[key] || key;
      },
    }),
    {
      name: 'language-storage',
    }
  )
);
