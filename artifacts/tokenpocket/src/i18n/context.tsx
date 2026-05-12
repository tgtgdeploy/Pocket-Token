import { createContext, useContext, useState, ReactNode } from "react";
import en, { Translations } from "./en";
import zh from "./zh";
import ko from "./ko";
import ja from "./ja";
import ru from "./ru";
import es from "./es";
import vi from "./vi";
import pt from "./pt";
import th from "./th";
import fil from "./fil";
import hi from "./hi";

export type Lang = "en" | "zh" | "ko" | "ja" | "ru" | "es" | "vi" | "pt" | "th" | "fil" | "hi";

export const LANGUAGES: { code: Lang; label: string; labelEn: string }[] = [
  { code: "en",  label: "English",    labelEn: "English" },
  { code: "zh",  label: "中文简体",   labelEn: "Chinese (Simplified)" },
  { code: "ko",  label: "한국어",     labelEn: "Korean" },
  { code: "ja",  label: "日本語",     labelEn: "Japanese" },
  { code: "ru",  label: "Русский",    labelEn: "Russian" },
  { code: "es",  label: "Español",    labelEn: "Spanish" },
  { code: "vi",  label: "Tiếng Việt", labelEn: "Vietnamese" },
  { code: "pt",  label: "Português",  labelEn: "Portuguese" },
  { code: "th",  label: "ภาษาไทย",   labelEn: "Thai" },
  { code: "fil", label: "Filipino",   labelEn: "Filipino" },
  { code: "hi",  label: "हिंदी",     labelEn: "Hindi" },
];

const VALID_LANGS = new Set<string>(LANGUAGES.map((l) => l.code));

const TRANSLATIONS: Record<Lang, Translations> = {
  en, zh, ko, ja, ru, es, vi, pt, th, fil, hi,
};

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
  t: en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = localStorage.getItem("tp-lang");
    return (stored && VALID_LANGS.has(stored) ? stored : "en") as Lang;
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("tp-lang", l);
  };

  const t = TRANSLATIONS[lang] ?? en;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
