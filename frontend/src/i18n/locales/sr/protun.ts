/**
 * Усмеравање ProTun: платно са шемом правила.
 * Структура прати ru/protun.ts.
 */
import type ru from "../ru/protun"
import type { LocaleShape } from "../../locale-shape"

export default {
    title: "Усмеравање",

    tooSmall: {
        title: "Повећајте прозор",
        description: "Платну ProTun потребно је више простора. Промените величину прозора. Ваша правила су сачувана и даље раде.",
    },

    toolbar: {
        blocks: "Блокови",
        showPalette: "Прикажи панел блокова",
        hidePalette: "Сакриј панел блокова",
        open: "Отвори",
        export: "Извези .protun",
        newCanvas: "Ново платно",
    },

    scope: {
        global: "Глобално",
        globalHint: "За све профиле",
        profilesHeader: "Профили · важе пре глобалних",
        profileFallback: "Профил",
        providerRules: "Правила провајдера",
        ownRules: "Ваша правила",
        active: "активан",
    },

    notice: {
        providerLocked: "Правила овог профила одређује провајдер. Додајте своја у одељку Глобално: она се примењују након правила провајдера.",
        providerPreset: "Ово су правила провајдера. Ако их измените, постају ваша правила за овај профил.",
        profileRules: "Ова правила важе само за овај профил и проверавају се пре глобалних.",
    },

    conflicts: {
        one: "Сукоб правила",
        many: "Сукоба правила: {{count}}",
        blocksConnect: ": VPN се неће повезати док га не решите",
        blocksPro: ": у режиму Pro, VPN се неће повезати са оваквим подешавањем",
        showOnCanvas: "Прикажи на платну",
        andMore: "и још {{count}}",
    },

    canvas: {
        placeHint: "Кликните на платно да поставите · Esc за отказивање",
        emptyTitle: "Празно платно",
        emptyDescription: "Додајте извор саобраћаја и одредиште, па их повежите.",
        openFile: "Отвори .protun",
        addHere: "додај овде",
        cutEdge: "Уклони везу",
    },

    newCanvasDialog: {
        title: "Започети ново платно?",
        description: "Сва правила у „{{scope}}“ биће обрисана, укључујући и на диску. Ако су вам и даље потребна, прво их извезите у .protun.",
        confirm: "Очисти",
    },

    palette: {
        title: "Блокови",
        hint: "Превуците на платно или кликните па изаберите где да поставите",
        hide: "Сакриј панел",
        alreadyOnCanvas: "Већ на платну",
        alreadyOnCanvasSuffix: " · већ на платну",
        emptyList: "Списак је празан",
        add: "Додај",

        group: {
            sources: "Извори саобраћаја",
            fallback: "Подразумевано",
            destinations: "Одредишта",
            logic: "Логика",
            other: "Остало",
        },
    },

    contextMenu: {
        duplicate: "Умножи",
        delete: "Избриши",
        countSuffix: " ({{count}})",
    },

    kind: {
        apps: {
            label: "Апликације",
            description: "По називу процеса",
            itemLabel: "Назив процеса",
            itemHint: "Више ставки одвојте зарезом: chrome.exe, telegram.exe",
        },
        domains: {
            label: "Домени",
            description: "Сајтови и поддомени",
            itemLabel: "Домен или шаблон",
            itemHint: "Више ставки одвојте зарезом: youtube.com, *.google.com",
        },
        ipRanges: {
            label: "IP адресе / Мреже",
            description: "IP адресе и CIDR",
            itemLabel: "IP адреса или CIDR",
            itemHint: "Више ставки одвојте зарезом: 192.168.1.0/24, 10.0.0.1",
        },
        geoip: {
            label: "Земље",
            description: "IP адресе по земљама",
        },
        geosite: {
            label: "Категорије сајтова",
            description: "Готови спискови домена",
        },
        ports: {
            label: "Портови",
            description: "Бројеви и опсези",
            placeholder: "443 или 1000-2000",
            itemLabel: "Порт или опсег",
            itemHint: "Порт од 1 до 65535 или опсег са цртицом. Више ставки одвојте зарезом: 80, 443, 1000-2000.",
            range: "опсег",
        },
        protocols: {
            label: "Протоколи",
            description: "По врсти саобраћаја",
        },
        network: {
            label: "Мрежа",
            description: "TCP или UDP",
        },
        vpn: {
            label: "Преко VPN-а",
            description: "Шифровано у тунелу",
            statusText: "Иде преко VPN сервера",
        },
        server: {
            label: "Сервер",
            description: "Одређени сервер",
            statusText: "Увек преко изабраног сервера",
        },
        direct: {
            label: "Директно",
            description: "Заобилази тунел",
            statusText: "Као без VPN-а, са ваше IP адресе",
        },
        block: {
            label: "Блокирај",
            description: "Прекида везу",
            statusText: "Сајт или апликација се неће учитати",
        },
        other: {
            label: "Све остало",
            description: "Све што не одговара ниједном правилу",
            statusText: "Проверава се после свих осталих правила",
        },
    },

    protocol: {
        bittorrent: "Торенти: пир-чворови, DHT, трекери",
        quic: "HTTP/3: YouTube, Google и други",
        tls: "Шифровани сајтови (HTTPS)",
        http: "Нешифровани сајтови",
        tcp: "Веб-сајтови, преузимања, већина апликација",
        udp: "Игре, позиви, QUIC",
    },

    logic: {
        and: {
            label: "Блок И",
            description: "Сви услови",
            note: "Поклапа се само ако се поклапају СВИ улази",
        },
        or: {
            label: "Блок ИЛИ",
            description: "Било који услов",
            note: "Поклапа се ако се поклапа БАР ЈЕДАН улаз",
        },
    },

    comment: {
        title: "Белешка",
        description: "Коментар на платну",
        placeholder: "Додајте белешку о овом делу платна...",
    },

    rule: {
        only: "Само ове",
        except: "Све осим",
        allApps: "Све апликације",
        everything: "Све, без изузетака",
        emptyList: "Списак је празан",
        searchIn: "Претражи {{count}} ставки",
        clearSearch: "Очисти претрагу",
        legacyExcept: "Изузеци: {{count}}",
        reset: "поништи",
        add: "Додај",
        pickRunning: "Изабери из покренутих апликација",
        invalidPort: "Неисправан порт: унесите број од 1 до 65535 или опсег попут 1000-2000.",
    },

    order: {
        priority: "Приоритет #{{rank}} од {{total}}",
        explain: "Што је картица више на платну, њено правило се раније проверава.",
        overrides: "Преузима саобраћај који одговара оба правила од {{ranks}}.",
        rank: "#{{rank}}",
        shadowed: "Никада се не поклапа: #{{rank}} је изнад и преузима сав саобраћај. Померите ову картицу изнад.",
    },

    conflictCard: {
        title: "Сукоб правила",
        sameConditions:
            "Услови су истоветни. Померите једну картицу изнад друге (горња има предност) или их спојите у једну.",
        overlap: "Померите једну картицу изнад друге (горња има предност), уклоните заједничку ставку или сузите правило блоком И.",
    },

    server: {
        fallbackName: "Сервер",
        fallbackProfile: "Профил",
        choose: "Изаберите сервер",
        missing: "Сервер није пронађен",
        missingFallback: "Сервер није пронађен, користи се VPN",
        notChosen: "Још није изабран, користи се VPN",
        via: "Преко",
        viaDirect: "Директно",
        removeVia: "Уклони чвор",

        picker: {
            title: "Сервер за ово правило",
            search: "Претражи сервере",
            ping: "Пинг",
            pingHint: "Провери пинг",
            noServers: "Овај профил нема сервера",
            latency: "{{value}} мс",
        },
    },

    geo: {
        titleCountries: "Земље и IP спискови",
        titleCategories: "Категорије сајтова",
        selected: "Изабрано: {{count}}",
        searchCountries: "Србија, rs, ru-blocked…",
        searchCategories: "youtube, ads, ru-blocked…",
        downloading: "Преузимање базе…",
        downloadingHint: "Само једном, након тога се сама ажурира",
        downloadFailed: "Преузимање базе није успело. Проверите интернет везу и покушајте поново.",
        loadFailed: "Учитавање базе није успело",
        retry: "Покушај поново",
        popular: "Популарно",
        all: "Све",
        attributes: "Атрибути категорије (@ads, @cn …)",
        attributesLoading: "Учитавање атрибута…",
        attributesFailed: "Учитавање атрибута није успело",
        attributesNone: "Ова категорија нема атрибуте",
        more: "Још {{count}}. Сузите претрагу",
        done: "Готово",

        label: {
            private: "Локалне мреже",
            ruBlocked: "Блокирано у Русији",
            ruBlockedCommunity: "Блокирано у Русији (заједница)",
            ruBlockedAll: "Блокирано у Русији (све)",
            ruAvailableOnlyInside: "Ради само из Русије",
            categoryAdsAll: "Огласи",
            categoryAds: "Огласи (основно)",
            categoryRu: "Руски сајтови",
            categoryGovRu: "Руски државни сајтови",
            categoryGames: "Игре",
            categoryAi: "AI сервиси",
            yandex: "Јандекс",
            vk: "VK",
        },
    },

    file: {
        untitled: "Без назива",
        saveFailed: "Чување датотеке није успело",
        readFailed: "Читање датотеке није успело",
    },

    parse: {
        nodeNotObject: "Чвор #{{index}}: очекиван је објекат",
        nodeNoId: "Чвор #{{index}}: недостаје или је празан id",
        nodeBadPosition: "Чвор „{{id}}“: неисправан положај",
        nodeUnknownKind: "Чвор „{{id}}“: непозната врста „{{kind}}“",
        edgesBroken: "Списак веза је оштећен и занемарен",
        edgeBroken: "Веза #{{index}}: оштећена, прескочена",
        edgeMissingNode: "Веза #{{index}}: упућује на непостојећи чвор, прескочена",
        edgeComment: "Веза #{{index}}: белешке се не могу повезивати, прескочена",
        edgeDirection: "Веза #{{index}}: неисправан смер, прескочена",
        edgeOtherToLogic: "Веза #{{index}}: „Све остало“ се не може повезати са логичким блоком, прескочена",
        edgeDuplicateSource: "Веза #{{index}}: извор већ има излазну везу, прескочена",
        notJson: "Датотека је оштећена: није JSON",
        notObject: "Датотека је оштећена: очекиван је објекат",
        notProtun: "Ово није .protun датотека",
        unsupportedVersion: "Неподржана верзија формата ({{version}}). Ажурирајте апликацију.",
        noGraph: "Датотека је оштећена: недостаје граф",
        duplicateId: "Дуплиран id чвора: „{{id}}“",
        multipleOther: "Пронађено је више картица „Све остало“. Користиће се само једна",
    },

    toast: {
        otherOnlyToDestination: "„Све остало“ може да се повеже само са одредиштем (VPN, Директно или Блокирај)",
        logicCycle: "Логички блокови не могу да се повезују у петљу",
        saveFailed: "Чување правила није успело",
        loadFailed: "Учитавање ProTun правила није успело",
        exported: "Платно је сачувано",
        exportFailed: "Чување платна није успело",
        importWarnings: "Учитано уз упозорења ({{count}})",
        importFailed: "Учитавање датотеке није успело",
        modeFailed: "Промена режима није успела",
    },
} satisfies LocaleShape<typeof ru>
