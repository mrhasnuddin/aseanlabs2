import { useRouter } from 'next/router';
import en from '@/locales/en.json';
import ms from '@/locales/ms.json';
import id from '@/locales/id.json';
import zhTW from '@/locales/zh-TW.json';
import zhCN from '@/locales/zh-CN.json';
import vi from '@/locales/vi.json';
import ja from '@/locales/ja.json';
import ko from '@/locales/ko.json';
import kk from '@/locales/kk.json';
import ru from '@/locales/ru.json';

const dictionaries: Record<string, Record<string, string>> = {
  en,
  ms,
  id,
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  vi,
  ja,
  ko,
  kk,
  ru,
};

export const LOCALE_NAMES: Record<string, string> = {
  en: 'English',
  ms: 'Bahasa Melayu',
  id: 'Bahasa Indonesia',
  'zh-TW': '繁體中文',
  'zh-CN': '简体中文',
  vi: 'Tiếng Việt',
  ja: '日本語',
  ko: '한국어',
  kk: 'Қазақша',
  ru: 'Русский',
};

export const LOCALE_SHORT: Record<string, string> = {
  en: 'EN',
  ms: 'MS',
  id: 'ID',
  'zh-TW': '繁',
  'zh-CN': '简',
  vi: 'VI',
  ja: 'JA',
  ko: 'KO',
  kk: 'KK',
  ru: 'RU',
};

export const LOCALE_FLAGS: Record<string, string> = {
  en: '🇬🇧',
  ms: '🇲🇾',
  id: '🇮🇩',
  'zh-TW': '🇹🇼',
  'zh-CN': '🇨🇳',
  vi: '🇻🇳',
  ja: '🇯🇵',
  ko: '🇰🇷',
  kk: '🇰🇿',
  ru: '🇷🇺',
};

export function useTranslation() {
  const { locale = 'en' } = useRouter();
  const dict = dictionaries[locale] || dictionaries.en;

  function t(key: string): string {
    return dict[key] || dictionaries.en[key] || key;
  }

  return { t, locale };
}
