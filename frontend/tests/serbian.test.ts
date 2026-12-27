import { expect, test } from "bun:test"
import i18next from "i18next"
import en from "../src/i18n/locales/en"
import ru from "../src/i18n/locales/ru"
import sr from "../src/i18n/locales/sr"

function flatten(obj: Record<string, unknown>, prefix = ""): Record<string, string> {
    const out: Record<string, string> = {}
    for (const [key, value] of Object.entries(obj)) {
        const next = prefix ? `${prefix}.${key}` : key
        if (typeof value === "string") {
            out[next] = value
        } else if (value && typeof value === "object") {
            Object.assign(out, flatten(value as Record<string, unknown>, next))
        }
    }
    return out
}

const slots = (text: string) => (text.match(/\{\{\w+\}\}/g) ?? []).sort()

test("Serbian messages cover every key and preserve all interpolations", () => {
    const enFlat = flatten(en)
    const ruFlat = flatten(ru)
    const srFlat = flatten(sr)

    for (const [key, source] of Object.entries(enFlat)) {
        expect(srFlat[key], key).toBeTruthy()
        expect(slots(srFlat[key]), key).toEqual(slots(source))
    }

    // Every plural group in ru must have Serbian one/few/other forms with matching slots.
    const pluralBases = new Set(
        Object.keys(ruFlat)
            .filter((key) => /_(one|few|many|other)$/.test(key))
            .map((key) => key.replace(/_(one|few|many|other)$/, "")),
    )
    for (const base of pluralBases) {
        const ref = ruFlat[`${base}_other`]
        for (const suffix of ["one", "few", "other"] as const) {
            const k = `${base}_${suffix}`
            expect(srFlat[k], k).toBeTruthy()
            expect(slots(srFlat[k]), k).toEqual(slots(ref))
        }
    }
})

test("Serbian plural selection handles teens and compound numbers", async () => {
    const instance = i18next.createInstance()
    await instance.init({
        lng: "sr",
        resources: { sr: { translation: sr } },
        interpolation: { escapeValue: false },
    })

    expect(instance.t("onboarding.profile.available", { count: 1 })).toBe("Доступан је 1 профил")
    expect(instance.t("onboarding.profile.available", { count: 2 })).toBe("Доступна су 2 профила")
    expect(instance.t("onboarding.profile.available", { count: 5 })).toBe("Доступно је 5 профила")
    expect(instance.t("onboarding.profile.available", { count: 11 })).toBe("Доступно је 11 профила")
    expect(instance.t("onboarding.profile.available", { count: 21 })).toBe("Доступан је 21 профил")
    expect(instance.t("onboarding.profile.available", { count: 22 })).toBe("Доступна су 22 профила")
})
