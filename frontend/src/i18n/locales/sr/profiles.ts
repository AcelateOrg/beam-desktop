/**
 * Профили: списак, додавање, извоз, параметри.
 * Структура прати ru/profiles.ts.
 */
import type ru from "../ru/profiles"
import type { LocaleShape } from "../../locale-shape"

export default {
    title: "Профили",
    add: "Додај профил",
    empty: "Још нема профила. Додајте први!",
    noProfile: "Нема профила",

    card: {
        active: "Активан",
        providerChannel: "Канал провајдера",
        unlimitedTraffic: "Неограничен саобраћај",
        unlimited: "Неограничено",
    },

    menu: {
        refresh: "Освежи",
        settings: "Подешавања",
        export: "Извези",
        delete: "Избриши",
    },

    deleteDialog: {
        title: "Избрисати профил?",
        description: "„{{name}}“ ће бити трајно избрисан. Ова радња се не може опозвати.",
        confirm: "Избриши",
    },

    addModal: {
        title: "Додај профил",

        method: {
            url: { title: "URL", hint: "Линк претплате" },
            beam: { title: "Прдим", hint: "Увоз из .beam датотеке" },
        },

        url: {
            placeholder: "https://... или vless://...",
            hint: "vless://, vmess://, trojan://, ss://, hy2:// или линк претплате (HTTP/HTTPS)",
            insecure: "⚠️ Нешифрована веза",
        },

        file: {
            choose: "Изаберите .beam датотеку",
            orDrop: "или је превуците овде",
            dropHere: "Пустите овде",
        },

        submit: "Увези",
        submitting: "Увозим...",

        error: {
            onlyBeam: "Подржане су само .BEAM датотеке",
            importFailed: "Увоз није успео",
            fillFields: "Попуните поља",
        },
    },

    exportModal: {
        title: "Извези профил",

        method: {
            beam: { title: "Прдим", hint: ".beam датотека" },
            raw: { title: "RAW", hint: "Линкови сервера" },
            qr: { title: "QR", hint: "За телефон" },
        },

        copySubscription: "Копирај линк претплате",
        loading: "Учитавање...",

        qr: {
            subscription: "Линк претплате",
            server: "Сервер {{index}}",
            nothing: "Овај профил нема линк претплате ни сачуване линкове сервера, па нема шта да се стави у QR код",
            hintSubscription: "У апликацији Прдим на телефону: Додај профил → QR код",
            hintServer: "Само овај сервер. Скенирајте у Прдиму или било ком другом клијенту",
            copyLink: "Линк",
            copyImage: "Копирај QR",
            copied: "Копирано",
            tooLong: "Линк је предугачак за QR код. Уместо тога користите .beam или RAW извоз.",
            ariaLabel: "QR код",
        },

        beam: {
            fileName: "Назив датотеке",
            download: "Преузми",
            exporting: "Извозим...",
        },

        raw: {
            none: "Овај профил нема сачуваних линкова: није увезен из обичних vless/vmess/trojan/ss/hy2 линкова",
            untitled: "Без назива",
            copy: "Копирај",
            copyAll: "Копирај све",
        },

        toast: {
            fileSaved: "Датотека је сачувана",
            showInFolder: "Прикажи у фасцикли",
            linkCopied: "Линк је копиран",
            imageCopyFailed: "Копирање слике није успело",
        },
    },

    settingsModal: {
        title: "Подешавања профила",

        autoRefresh: {
            title: "Аутоматски ажурирај претплату",
            disabled: "Искључено: претплата се неће сама ажурирати",
            ownSchedule: "Ажурира се на сваких {{hours}} ч по вашем распореду",
            providerInterval: "Аутоматски се ажурира на сваких {{hours}} ч",
            providerSchedule: "Аутоматски се ажурира по распореду провајдера",
        },

        override: {
            title: "Прилагођени распоред",
            active: "Ажурирај на сваких {{hours}} ч уместо по распореду провајдера",
            emptyWithInterval: "Оставите празно за распоред провајдера ({{hours}} ч)",
            empty: "Оставите празно за распоред провајдера",
            hoursUnit: "ч",
        },

        noSubscription: "Овај профил нема претплату, па аутоматско ажурирање није доступно.",
        done: "Готово",
    },

    toast: {
        refreshing: "Ажурирам профил…",
        refreshed: "Профил је ажуриран",
        refreshFailed: "Ажурирање није успело",
        autoRefreshFailed: "Промена аутоматског ажурирања није успела",
        scheduleFailed: "Промена распореда ажурирања није успела",
        exportFailed: "Извоз није успео",
        linksFailed: "Преузимање линкова није успело",
        saveFileFailed: "Чување датотеке није успело",
        saveLinksFailed: "Чување линкова није успело",
    },

    externalImport: {
        title: "Додати овај профил?",
        source: "Извор: {{source}}",
        beamLink: "beam:// линк",
        confirm: "Додај",
        cancel: "Откажи",
        failed: "Увоз beam:// линка није успео",
    },
} satisfies LocaleShape<typeof ru>
