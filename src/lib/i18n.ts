import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import zh from '@/content/i18n/zh.json'
import en from '@/content/i18n/en.json'

// 排灣語詞彙（PaiwanTerm）不透過這裡的字典切換，資料另外來自 content/glossary.json，
// 語言切換時保持原樣顯示（設計原則 §4：三語版面）。
i18n.use(initReactI18next).init({
  resources: {
    zh: { translation: zh },
    en: { translation: en },
  },
  lng: 'zh',
  fallbackLng: 'zh',
  interpolation: { escapeValue: false },
})

export default i18n
export type SupportedLang = 'zh' | 'en'
