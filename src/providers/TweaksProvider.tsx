import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang, Tone, Variant } from '../i18n';

interface TweaksState {
  variant: Variant;
  tone: Tone;
  lang: Lang;
  setVariant: (v: Variant) => void;
  setTone: (t: Tone) => void;
  setLang: (l: Lang) => void;
}

const TweaksCtx = createContext<TweaksState | null>(null);

const STORAGE_KEY = 'speak-on-the-way:tweaks';

interface Persisted { variant?: Variant; tone?: Tone; lang?: Lang; }

function loadPersisted(): Persisted {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Persisted;
  } catch {
    return {};
  }
}

function savePersisted(v: Persisted) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
  } catch {
    // ignore write failures (private mode, etc.)
  }
}

export function TweaksProvider({ children }: { children: ReactNode }) {
  const initial = loadPersisted();
  const [variant, setVariant] = useState<Variant>(initial.variant ?? 'diner');
  const [tone, setTone] = useState<Tone>(initial.tone ?? 'fun');
  const [lang, setLang] = useState<Lang>(initial.lang ?? 'he');

  useEffect(() => {
    document.body.setAttribute('data-variant', variant);
    document.body.setAttribute('data-tone', tone);
    document.body.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'he' ? 'rtl' : 'ltr');
    savePersisted({ variant, tone, lang });
  }, [variant, tone, lang]);

  return (
    <TweaksCtx.Provider value={{ variant, tone, lang, setVariant, setTone, setLang }}>
      {children}
    </TweaksCtx.Provider>
  );
}

export function useTweaks(): TweaksState {
  const ctx = useContext(TweaksCtx);
  if (!ctx) throw new Error('useTweaks must be used inside <TweaksProvider>');
  return ctx;
}
