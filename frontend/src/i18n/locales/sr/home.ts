/**
 * Почетна: дугме за повезивање и све око њега.
 * Структура прати ru/home.ts.
 */
import type ru from "../ru/home"
import type { LocaleShape } from "../../locale-shape"

export default {
    status: {
        paused: "Интернет је паузиран",
        error: "Повезивање није успело",
        switching: "Пребацивање сервера...",
        switched: "Сервер је промењен!",
        connecting: "Повезивање...",
        unhealthy: "Проблеми са везом",
        connected: "Повезани сте!",
        noProfile: "Додајте профил",
        idle: "Додирните за повезивање",
    },

    stats: {
        unstable: "Нестабилна веза",
        ping: "Пинг",
        time: "Време",
        downloaded: "Примљено",
        uploaded: "Послато",
    },

    nodeSelector: {
        placeholder: "Изаберите сервер",
        switching: "Пребацивање...",
        pinned: "Закачено",
        allServers: "Сви сервери",
    },

    radial: {
        hintHold: "Превуците до сервера",
        hintClick: "Изаберите сервер",
        alreadyHere: "тренутни",
        connect: "повежи",
        switch: "пребаци",
        allServers: "Сви сервери",
        allShort: "Сви",
        more: "још {{count}}",
    },

    killSwitch: {
        failed: "Грешка Kill Switch-а: {{error}}",
        title: "Kill Switch је укључен",
        details: "Детаљи",
        tooltip: "Само Прдим и локална мрежа могу да приступе интернету. Све остало се враћа чим се VPN поново повеже.",
        reason: "Разлог: {{reason}}",
        description: "VPN је прекинут, па је интернет паузиран ради спречавања цурења",
        reconnect: "Повежи поново",
        restoreInternet: "Врати интернет",

        toast: {
            restoreFailed: "Није успело враћање интернета",
            saveFailed: "Чување није успело",
        },
    },

    toast: {
        disconnectError: "Прекид везе није успео",
    },
} satisfies LocaleShape<typeof ru>
