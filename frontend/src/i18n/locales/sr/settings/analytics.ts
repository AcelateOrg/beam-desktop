/**
 * Подешавања → Статистика
 * Структура прати ru/settings/analytics.ts.
 */
import type ru from "../../ru/settings/analytics"
import type { LocaleShape } from "../../../locale-shape"

export default {
    title: "Статистика",

    period: {
        today: "Данас",
        week: "7 дана",
        month: "30 дана",
        all: "Све време",
    },

    reset: "Обриши статистику",

    empty: {
        title: "Овде још нема ничега",
        description: "Повежите се на VPN и овде ће се приказати саобраћај, трајање и најчешће коришћени сервери. Подаци остају само на овом уређају.",
        period: "Нема података за овај период",
    },

    kpi: {
        downloaded: "Примљено",
        uploaded: "Послато",
        since: "од {{date}}",
        time: "Време на VPN-у",
        activeDays_one: "{{count}} дан са везом",
        activeDays_few: "{{count}} дана са везом",
        activeDays_other: "{{count}} дана са везом",
        sessions: "Сесије",
        average: "у просеку {{time}}",
    },

    traffic: {
        title: "Саобраћај",
        hintHourly: "Колико је података данас прошло кроз VPN по сатима.",
        hintDaily: "Колико је података прошло кроз VPN по данима.",
        downloaded: "Примљено",
        uploaded: "Послато",
        empty: "Нема саобраћаја у овом периоду",
    },

    routes: {
        title: "Куда иде саобраћај",
        hint: "<b>Преко VPN-а</b>: кроз сервер. <b>Директно</b>: заобилази VPN према правилима усмеравања (локална мрежа, изузети сајтови и апликације).",
        proxy: "Преко VPN-а",
        direct: "Директно",
        proxyCaption: "преко VPN-а",
        blocked: "Блокирано",
        blockedCount_one: "{{value}} веза",
        blockedCount_few: "{{value}} везе",
        blockedCount_other: "{{value}} веза",
        empty: "Приказује се у TUN режиму након повезивања",
    },

    untitled: "Без назива",
    others: "Остало ({{count}})",
    totalCaption: "укупно",

    profiles: {
        title: "Профили",
        hint: "Како је саобраћај распоређен између претплата и профила.",
    },

    nodes: {
        title: "Сервери",
        hint: "Ваши најчешће коришћени сервери. Пребаците приказ да упоредите по саобраћају или времену.",
        byTraffic: "Саобраћај",
        byTime: "Време",
    },

    apps: {
        title: "Апликације",
        hint: "Сав саобраћај апликација, и преко VPN-а и директно. Доступно само у TUN режиму: у системском проксију апликације се не разликују и групишу се под „Преко проксија“.",
        viaProxy: "Преко проксија",
        system: "Систем",
        tunOnly: "Да бисте видели саобраћај по апликацијама, укључите TUN режим у подешавањима везе.",
        collapse: "Прикажи мање",
        more: "још {{count}} · {{size}}",
    },

    resetDialog: {
        title: "Обрисати статистику?",
        description: "Сва историја саобраћаја и времена биће обрисана. Ова радња се не може опозвати.",
        confirm: "Обриши",
    },

    toast: {
        reset: "Статистика је обрисана",
        resetFailed: "Брисање није успело",
    },
} satisfies LocaleShape<typeof ru>
