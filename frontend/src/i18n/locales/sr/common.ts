/**
 * Заједничке речи и дугмад која се понављају на различитим екранима.
 * Структура прати ru/common.ts.
 */
import type ru from "../ru/common"
import type { LocaleShape } from "../../locale-shape"

export default {
    action: {
        save: "Сачувај",
        saving: "Чување...",
        cancel: "Откажи",
        copy: "Копирај",
        copyAll: "Копирај све",
        refresh: "Освежи",
        clear: "Очисти",
        search: "Претражи",
        searchPlaceholder: "Претрага...",
        back: "Назад",
        details: "Детаљи",
        more: "Још",
    },

    loading: "Учитавање...",
    nothingFound: "Ништа није пронађено",

    unit: {
        bytes: "Б",
        kilobytes: "КБ",
        megabytes: "МБ",
        gigabytes: "ГБ",
        terabytes: "ТБ",
        ms: "{{value}} мс",
        unlimited: "∞",
    },

    sizeShort: {
        bytes: "Б",
        kilobytes: "КБ",
        megabytes: "МБ",
        gigabytes: "ГБ",
        terabytes: "ТБ",
    },

    duration: {
        seconds: "{{value}} с",
        minutes: "{{value}} мин",
        hours: "{{h}} ч",
        hoursMinutes: "{{h}} ч {{m}} м",
        secondsAgo: "пре {{value}} с",
        minutesAgo: "пре {{value}} мин",
    },

    daysLeft: {
        expired: "Истекло",
        today: "Истиче данас",
        count_one: "{{count}} дан",
        count_few: "{{count}} дана",
        count_other: "{{count}} дана",
    },

    unsaved: {
        message: "Имате несачуваних измена",
    },
} satisfies LocaleShape<typeof ru>
