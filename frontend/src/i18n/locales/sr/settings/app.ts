/**
 * Подешавања → Апликација
 * Структура прати ru/settings/app.ts.
 */
import type ru from "../../ru/settings/app"
import type { LocaleShape } from "../../../locale-shape"

export default {
    title: "Апликација",

    language: {
        title: "Језик",
        description: "Језик интерфејса апликације Прдим",
        unavailable: "Превод ускоро стиже",
    },

    behavior: {
        title: "Понашање",
        description: "Како се апликација покреће и ради на систему",

        launchOnStartup: {
            title: "Покрени при покретању система",
            description: "Аутоматски покрени апликацију при пријави.",
            descriptionMacos: "Није доступно на macOS-у.",
        },
        autoConnect: {
            title: "Повежи се аутоматски",
            description: "Повежи се са последњим профилом одмах по покретању.",
        },
        subscriptionAutoRefresh: {
            title: "Аутоматски ажурирај претплате",
            description: "Повремено проверавај линкове претплата ради ажурирања сервера.",
        },
        minimizeToTray: {
            title: "Смањи у системску траку",
            description: "Сакриј прозор у области обавештења уместо да затвориш апликацију.",
            descriptionMacos: "Систем овим управља преко Dock-а.",
        },
    },

    ping: {
        title: "Пинг и дијагностика",
        description: "Начин мерења кашњења и доступности сервера",

        nodeMode: {
            title: "Провера сервера",
            description: "Како се проверавају сервери на списку пре повезивања.",
            auto: "Аутоматски (по протоколу)",
            protocol: "По протоколу",
            tcp: "TCP пинг",
        },
        connectionMode: {
            title: "Пинг везе",
            description: "HTTP мери стварни тунел од краја до краја, а TCP директну путању.",
            http: "HTTP (тунел)",
            tcp: "TCP (директно)",
        },
    },

    hwid: {
        title: "Идентификатор уређаја (HWID)",
        description: "Користе га сервери и претплате са ограничењем броја уређаја",

        send: {
            title: "Шаљи HWID",
            description: "Укључи јединствени хеш уређаја у захтеве за претплату.",
        },
        value: {
            title: "Вредност HWID-а",
            description: "Режим: {{mode}}",
            configure: "Подеси",
        },
        mode: {
            disabled: "Искључено",
            manual: "Ручно",
            auto: "Аутоматски",
        },
    },

    hwidPage: {
        title: "HWID",
        cardTitle: "Идентификатор уређаја",
        cardDescription: "Насумични UUID који Прдим шаље при ажурирању претплата. Није везан за ваш хардвер.",
        mode: "Режим",
        modeAuto: "Генерише се аутоматски",
        modeManual: "Ручно задато",
        value: "Вредност",
        regenerate: "Направи нови",
        loadFailed: "Учитавање HWID подешавања није успело",
        saveFailed: "Чување HWID-а није успело",
    },

    service: {
        title: "Одржавање",
        description: "Враћање савета и почетног подешавања",

        onboarding: {
            title: "Почетни екран",
            description: "Поново покрени чаробњак за почетно подешавање.",
            action: "Покрени поново",
            resetting: "Ресетовање...",
        },
    },

    toast: {
        loadFailed: "Учитавање подешавања апликације није успело",
        saveError: "Грешка при чувању",
        saved: "Подешавања су сачувана",
        saveFailed: "Чување подешавања апликације није успело",
        onboardingResetFailed: "Ресетовање почетног екрана није успело",
    },
} satisfies LocaleShape<typeof ru>
