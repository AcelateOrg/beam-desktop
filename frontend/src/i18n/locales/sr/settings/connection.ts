/**
 * Подешавања → Веза
 * Структура прати ru/settings/connection.ts.
 */
import type ru from "../../ru/settings/connection"
import type { LocaleShape } from "../../../locale-shape"

export default {
    title: "Веза",

    mode: {
        title: "Режим рада",
        description: "Како Прдим усмерава ваш мрежни саобраћај",
        tun: {
            title: "TUN интерфејс",
            description: "Препоручено. Сав системски саобраћај са овог уређаја иде кроз тунел.",
        },
        systemProxy: {
            title: "Системски прокси",
            description: "Саобраћај иде преко системских прокси подешавања. Неке апликације могу да га заобиђу.",
        },
        flakyMac: "На macOS-у системски прокси не ради свуда. TUN је бољи избор",
        flakyLinux: "На Linux-у системски прокси не ради свуда. TUN је бољи избор",
        address: "Адреса",
        port: "Порт",
    },

    killSwitch: {
        title: "Заштита од цурења",
        description: "Ништа не пролази мимо VPN-а",
        row: "Ако VPN пукне, интернет се паузира док се веза не обнови",
        details: "Укључује се само ако VPN сам прекине везу. Ако прекинете ручно, интернет се одмах враћа. Док је паузиран, Прдим и локална мрежа и даље раде.",
        detailsTun: " У TUN режиму блокира и DNS и IPv6 цурења.",
        enabled: "Kill Switch је укључен",
        disabled: "Kill Switch је искључен",
    },

    dns: {
        title: "DNS",
        description: "Упити иду кроз VPN",
        adguardCaption: "Блокира огласе",
        custom: "Прилагођено",
        customCaption: "Ваш сопствени сервер",
        primary: "Примарни",
        primaryPlaceholder: "1.1.1.1 или https://…",
        secondary: "Секундарни",
        secondaryPlaceholder: "необавезно",
        fromProfile: {
            title: "Користи DNS из профила",
            description: "Ако конфигурација претплате има сопствени DNS, користи га. Изабрани изнад користи се за сервере који га немају",
        },
        error: {
            empty: "Унесите DNS сервер",
            local: "Локални DNS сервер неће радити: упити би кружили унутар тунела",
        },
    },

    fragment: {
        title: "Фрагментација",
        description: "Помаже ако провајдер блокира VPN",
        mode: {
            off: { label: "Искључено", caption: "Без измена" },
            standard: { label: "Стандардно", caption: "Ради код већине" },
            strong: { label: "Јако", caption: "Ако стандардно не успе" },
            custom: { label: "Прилагођено", caption: "Ваша подешавања" },
        },
        packets: "Пакети",
        packetsPlaceholder: "tlshello или 1-3",
        length: "Величина дела, бајтови",
        interval: "Пауза, мс",
        maxSplit: "Макс. делова",
        maxSplitPlaceholder: "без ограничења",
        noise: "Шум пре повезивања",
        noiseAdd: "Додај",
        noiseDelay: "мс",
        noiseRemove: "Уклони",
        noiseType: {
            rand: "Насумично",
            str: "Ниска",
            hex: "HEX",
            base64: "Base64",
        },
        direct: {
            title: "Директан саобраћај",
            description: "Фрагментиши и сајтове који заобилазе VPN",
        },
    },

    mux: {
        title: "Мултиплексирање",
        description: "Више токова преко једне везе са сервером",
        row: "Брже отвара везе. Сервер мора да подржава ову опцију",
    },

    toast: {
        loadFailed: "Учитавање подешавања није успело",
        checkDns: "Проверите DNS подешавања",
        saved: "Подешавања су сачувана",
        savedHint: "Примениће се након поновног повезивања",
        saveFailed: "Чување подешавања није успело",
        noData: "нема података",
        sectionSaveFailed: "чување није успело",
    },
} satisfies LocaleShape<typeof ru>
