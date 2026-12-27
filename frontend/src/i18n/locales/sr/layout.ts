/**
 * Оквир прозора: навигација, бочна трака, ажурирања апликације.
 * Структура прати ru/layout.ts.
 */
import type ru from "../ru/layout"
import type { LocaleShape } from "../../locale-shape"

export default {
    nav: {
        home: { title: "Повезивање", short: "Почетна" },
        profiles: { title: "Профили", short: "Профили" },
        nodes: { title: "Конфигурације", short: "Сервери" },
        routing: { title: "Усмеравање", short: "Руте" },
        settings: { title: "Подешавања", short: "Поставке" },
    },

    sidebar: {
        toggle: "Прикажи или сакриј бочну траку",
    },

    sound: {
        mute: "Утишај звуке",
        enable: "Укључи звуке",
    },

    update: {
        available: "Доступно је ажурирање",
        version: "Верзија {{version}}",
        mandatory: "Обавезно ажурирање: ова верзија више није подржана",
        noChangelog: "Нема описа измена",
        download: "Преузми",
        downloading: "Преузимање...",
        installAndRestart: "Инсталирај и поново покрени",
        linuxTunNote:
            "Након поновног покретања, Прдим ће једном затражити дозволу за TUN. То је очекивано: дозволе су везане за извршну датотеку, која је управо замењена новом верзијом.",

        toast: {
            downloadFailed: "Преузимање ажурирања није успело",
            installFailed: "Инсталација ажурирања није успела",
        },
    },
} satisfies LocaleShape<typeof ru>
