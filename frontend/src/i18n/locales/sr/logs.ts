/**
 * Дневници и активне везе.
 * Структура прати ru/logs.ts. Редови дневника језгра Xray се не преводе.
 */
import type ru from "../ru/logs"
import type { LocaleShape } from "../../locale-shape"

export default {
    title: "Дневници",

    tabs: {
        logs: "Дневници",
        connections: "Везе",
    },

    toolbar: {
        recording: "Бележење",
        levelHint: "Колико су детаљни записи језгра",
        levelPlaceholder: "Ниво дневника",
        levelShort: "Ниво",
        openFolder: "Фасцикла дневника",
        openFolderHint: "Отвори фасциклу дневника (ту је и crash.log за пријаву грешака)",
        show: "Прикажи",
        all: "Све",
        rawView: "Сирови приказ",
        autoScroll: "Ауто-клизање",
        autoScrollOn: "Ауто-клизање укључено",
        autoScrollOff: "Ауто-клизање искључено",
        showRaw: "Прикажи сирово",
        showParsed: "Прикажи обрађено",
    },

    level: {
        off: "Искључено",
        error: "Само грешке",
        info: "Уобичајено",
        debug: "Детаљно",
    },

    empty: {
        logs: "Још нема записа",
        connections: "Нема активних веза",
        loggingOff: "Бележење је искључено",
        loggingOffHint: "Укључите га испод да видите шта се дешава",
        enableLogging: "Укључи бележење",
    },

    tooSmall: {
        title: "Прозор је премали",
        description: "Повећајте прозор да бисте прегледали дневнике",
    },

    raw: {
        closed: "(затворено)",
    },

    connections: {
        summary: {
            apps_one: "<b>{{count}}</b> апликација",
            apps_few: "<b>{{count}}</b> апликације",
            apps_other: "<b>{{count}}</b> апликација",
            connections_one: "<b>{{count}}</b> веза",
            connections_few: "<b>{{count}}</b> везе",
            connections_other: "<b>{{count}}</b> веза",
            noPerApp: "Без поделе по апликацијама",
            noPerAppHint: "У режиму системског проксија апликације се не могу разликовати. Пребаците на TUN да видите сваку апликацију.",
        },

        empty: "Нема активних веза",
        emptyHint: "Повежите се и овде ће се појавити ваше апликације и њихове везе",
        noConnections: "Нема веза",

        system: "Систем",
        all: "Све везе",

        group: {
            idle: "неактивно",
            active: "{{count}} активних",
        },

        section: {
            active: "Активне",
            closed: "Недавно затворене",
            of: "од {{total}}",
            closedHint: "Кратки захтеви трају делић секунде, па остају видљиви овде још 2 минута.",
        },

        row: {
            closedAgo: "затворено {{ago}}",
            close: "Затвори",
        },

        detail: {
            closeAll: "Затвори све",
            speed: "Брзина",
            downloaded: "Примљено",
            uploaded: "Послато",
            uptime: "Трајање",
        },

        route: {
            vpn: "VPN",
            direct: "Директно",
            block: "Блокирано",
            dns: "DNS",
            mixed: "VPN + директно",
        },

        rule: {
            user: "Правило: {{label}}",
            routing: "Правило усмеравања",
            app: "Правило апликације",
            lan: "Локална мрежа",
            dns: "DNS упит",
            final: "Подразумевано",
        },

        unit: {
            perSecond: "{{value}}/с",
        },
    },

    processPicker: {
        title: "Покренути процеси",
        refresh: "Освежи списак",
    },

    toast: {
        toggleFailed: "Промена стања бележења није успела",
        levelFailed: "Промена нивоа дневника није успела",
        openFolderFailed: "Отварање фасцикле дневника није успело",
        closeFailed: "Затварање везе није успело",
        closedMany: "Затворено веза: {{count}}",
        connectionsFailed: "Учитавање веза није успело",
        processesFailed: "Учитавање покренутих процеса није успело",
    },
} satisfies LocaleShape<typeof ru>
