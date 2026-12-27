import i18next from "i18next"
import { initReactI18next } from "react-i18next"

import { EventsEmit } from "@wailsjs/runtime/runtime"
import { APP_NAME } from "@/lib/identity"
import { isWailsNative } from "@/lib/wails-safe"
import { getLanguageInfo, LANGUAGES, SOURCE_LANGUAGE, type LanguageCode } from "./languages"
import type { LocaleShape } from "./locale-shape"
import en from "./locales/en"
import zhCN from "./locales/zh-CN"
import fa from "./locales/fa"
import ru from "./locales/ru"
import sr from "./locales/sr"
import tr from "./locales/tr"

// Rebrand inherited copy once at load time (before interpolating user names/URLs),
// preserving technical tokens such as .BEAM, beam://, beam-core and Beam Source License.
function rebrandTree<T>(node: T): T {
    if (typeof node === "string") {
        return node.replace(/(?<![./-])\b(?:BEAM|Beam)\b(?! Source)/g, APP_NAME) as T
    }
    if (node && typeof node === "object") {
        const copy: Record<string, unknown> = {}
        for (const [key, value] of Object.entries(node)) {
            copy[key] = rebrandTree(value)
        }
        return copy as T
    }
    return node
}

// Языки, для которых есть словарь. Остальные из LANGUAGES видны в
// переключателе, но выбрать их нельзя, пока нет перевода.
const RESOURCES: Partial<Record<LanguageCode, { translation: LocaleShape<typeof ru> }>> = {
    sr: { translation: sr },
    ru: { translation: rebrandTree(ru) },
    en: { translation: rebrandTree(en) },
    "zh-CN": { translation: rebrandTree(zhCN) },
    tr: { translation: rebrandTree(tr) },
    fa: { translation: rebrandTree(fa) },
}

const STORAGE_KEY = "beam-language"

export function isLanguageAvailable(code: string): code is LanguageCode {
    return code in RESOURCES
}

function readStoredLanguage(): LanguageCode | null {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY)
        return stored && isLanguageAvailable(stored) ? stored : null
    } catch {
        return null
    }
}

function applyDocumentLanguage(code: LanguageCode) {
    if (typeof document === "undefined") return
    const info = getLanguageInfo(code)
    document.documentElement.lang = info.code === "sr" ? "sr-Cyrl" : info.code
    document.documentElement.dir = info.dir
}

export function syncNativeLanguage(code: LanguageCode) {
    if (!isWailsNative()) return
    try {
        EventsEmit("app:ui-language", code)
    } catch {
        // Ignore when the native runtime bridge is unavailable.
    }
}

// Default to Serbian Cyrillic on first launch; respect existing stored selections.
const initialLanguage = readStoredLanguage() ?? "sr"

void i18next.use(initReactI18next).init({
    resources: RESOURCES,
    lng: initialLanguage,
    supportedLngs: LANGUAGES.map((l) => l.code),
    load: "currentOnly",
    // Недопереведённый язык добирает строки из английского, а тот из русского (исходника).
    fallbackLng: {
        sr: ["en", SOURCE_LANGUAGE],
        "zh-CN": ["en", SOURCE_LANGUAGE],
        en: [SOURCE_LANGUAGE],
        tr: ["en", SOURCE_LANGUAGE],
        fa: ["en", SOURCE_LANGUAGE],
        default: [SOURCE_LANGUAGE],
    },
    interpolation: { escapeValue: false },
    initAsync: false,
})

applyDocumentLanguage(initialLanguage)

export const i18n = i18next

// Глобальный t для всего приложения, включая сторы, хуки и константы модулей.
// При смене языка App перемонтирует дерево роутов, поэтому компонентам не
// нужен useTranslation, чтобы перерисоваться.
export const t = i18next.t.bind(i18next) as typeof i18next.t

export function getLanguage(): LanguageCode {
    const lng = i18next.resolvedLanguage ?? i18next.language
    return isLanguageAvailable(lng) ? lng : SOURCE_LANGUAGE
}

export async function setLanguage(code: LanguageCode): Promise<void> {
    if (!isLanguageAvailable(code)) return
    try {
        window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
        // Без localStorage язык просто не запомнится до следующего запуска.
    }
    applyDocumentLanguage(code)
    syncNativeLanguage(code)
    await i18next.changeLanguage(code)
}

export function onLanguageChanged(listener: (code: LanguageCode) => void): () => void {
    const handler = (lng: string) => listener(isLanguageAvailable(lng) ? lng : SOURCE_LANGUAGE)
    i18next.on("languageChanged", handler)
    return () => i18next.off("languageChanged", handler)
}

export { LANGUAGES, getLanguageInfo, type LanguageCode } from "./languages"
