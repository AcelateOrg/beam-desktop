/**
 * Чаробњак за прво покретање.
 * Структура прати ru/onboarding.ts.
 */
import type ru from "../ru/onboarding"
import type { LocaleShape } from "../../locale-shape"

export default {
    step: {
        language: {
            eyebrow: "Језик",
            title: "Изаберите језик",
            description: "Увек га можете променити у Подешавањима.",
        },
        welcome: {
            eyebrow: "Почетак",
            title: "Добро дошли у Прдим",
            description: "Хајде да подесимо основне ствари пре првог повезивања.",
        },
        theme: {
            eyebrow: "Изглед",
            title: "Изаберите тему",
            description: "Изаберите изглед који вам највише одговара.",
        },
        profile: {
            eyebrow: "Увоз",
            title: "Додајте профил",
            description: "Додајте претплату, .beam датотеку или JSON конфигурацију.",
        },
        behavior: {
            eyebrow: "Завршница",
            title: "Још пар ситница",
            description: "Укључите неколико опција за свакодневну употребу.",
        },
    },

    welcome: {
        title: "Добро дошли у Прдим",
        description: "Припремимо све за прво повезивање: изаберите тему, додајте профил и подесите понашање апликације.",
    },

    theme: {
        followsSystem: {
            windows: "Прати Windows",
            macos: "Прати macOS",
            linux: "Прати систем",
        },
        fixed: "Увек ова тема",
    },

    profile: {
        intro: "Ако већ имате профил, увезите га сада. Ако немате, слободно прескочите овај корак.",
        found: "Профил је пронађен",
        notAdded: "Још нема профила",
        available_one: "Доступан је {{count}} профил",
        available_few: "Доступна су {{count}} профила",
        available_other: "Доступно је {{count}} профила",
        canSkip: "Можете наставити и без профила",
        addMore: "Додај још један",
        import: "Увези",
    },

    behavior: {
        autostart: {
            title: {
                windows: "Покрени са системом Windows",
                macos: "Покрени при пријави",
                linux: "Покрени при пријави",
            },
            description: "Згодно ако користите Прдим сваког дана.",
            unavailableMacos: "Још није доступно на macOS-у.",
        },
        tray: {
            title: "Смањи у системску траку",
            description: "Затварање прозора сакрива апликацију уместо да је затвори.",
            descriptionMacos: "На macOS-у овим управља систем преко Dock-а.",
        },
    },

    nav: {
        skip: "Прескочи",
        back: "Назад",
        next: "Даље",
        finish: "Заврши",
        finishing: "Чување...",
    },

    toast: {
        saveFailed: "Чување подешавања није успело",
        finishFailed: "Завршетак подешавања није успео",
    },
} satisfies LocaleShape<typeof ru>
