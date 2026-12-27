/**
 * Конфигурације (списак сервера) и уређивач параметара сервера.
 * Структура прати ru/nodes.ts.
 */
import type ru from "../ru/nodes"
import type { LocaleShape } from "../../locale-shape"

export default {
    title: "Конфигурације",

    header: {
        pingAll: "Пингуј све",
        pingAllHint: "Провери кашњење свих сервера у свим категоријама",
        pinging: "Проверавам...",
        switching: "Пребацивање...",
    },

    group: {
        selectedHere: "Изабрани сервер је у овој групи",
        ping: "Пингуј сервере у овој групи",
    },

    banner: {
        openLink: "Отвори линк из овог обавештења",
        collapse: "Скупи",
        expand: "Прикажи више",
        support: "Подршка",
        hide: "Сакриј",
    },

    node: {
        timeout: "Истекло време",
        latency: "{{value}} мс",
        edited: "измењено",
        pinned: "Не ажурира се из претплате",
        insecure: "Небезбедно: сертификат сервера се не проверава, па саобраћај може бити пресретнут.",
    },

    contextMenu: {
        selected: "Већ изабрано",
        select: "Изабери сервер",
        edit: "Уреди конфигурацију",
    },

    empty: {
        title: "Нема сервера",
        description: "Додајте профил да видите његове сервере",
    },

    config: {
        fallbackTitle: "Конфигурација",
        subtitle: "Уређивач параметара сервера",
        notSet: "није подешено",
        resetToProvider: "Врати вредност провајдера",
        hint: "Пређите преко „?“ поред поља да видите стварни назив параметра. Измене важе након поновног повезивања.",
        resetEdits: "Поништи измене ({{count}})",
        staleLink:
            "Овај сервер је изостављен из извоза линкова: изворни линк описује конфигурацију пре ваших измена, па би дељење вратило стара подешавања.",

        section: {
            main: "Опште",
            server: "Сервер",
            access: "Приступ",
            tls: "TLS",
            reality: "REALITY",
            transport: "Пренос",
            core: "Језгро",
            chain: "Ланац",
            subscription: "Претплата",
            other: "Остало",
        },

        name: {
            label: "Назив",
            help: "Користи се само за приказ на списку. Не утиче на везу.",
            providerName: "назив провајдера: {{name}}",
        },

        field: {
            server: { label: "Адреса", help: "Домен или IP адреса на коју се повезујете." },
            port: { label: "Порт", help: "Порт сервера. Готово увек 443 за REALITY." },

            uuid: { label: "UUID", help: "Идентификатор корисника за VLESS и VMess." },
            password: { label: "Лозинка", help: "Лозинка за Trojan и Shadowsocks." },
            method: { label: "Шифра", help: "Начин шифровања за Shadowsocks, нпр. aes-256-gcm." },
            encryption: { label: "Шифровање", help: "VLESS нема сопствено шифровање, па је „none“ уобичајена вредност." },
            flow: {
                label: "XTLS ток",
                help: "Мора да се поклапа са сервером. Погрешан или сувишан ток прекида везу.",
            },
            packetEncoding: {
                label: "Кодирање UDP пакета",
                help: "Начин преноса UDP-а кроз везу. xudp је уобичајен избор за VLESS.",
            },

            tlsEnabled: { label: "Користи TLS", help: "Шифруј везу помоћу TLS-а." },
            sni: {
                label: "SNI",
                help: "Име сервера послато при руковању. За REALITY то је сајт иза кога се скривате, нпр. dl.google.com.",
            },
            alpn: { label: "ALPN", help: "Протоколи одвојени зарезом, нпр. h2, http/1.1." },
            utls: { label: "Прикривање руковања", help: "Имитирај прави прегледач на нивоу TLS-а (uTLS)." },
            fingerprint: {
                label: "Отисак прегледача",
                help: "Који прегледач да се имитира. Не прихвата сваки сервер сваки отисак. Ако веза не проради, пробајте chrome.",
            },
            insecure: {
                label: "Прескочи проверу сертификата",
                help: "Искључује проверу сертификата. Небезбедно, користите само за дијагностику.",
            },

            realityEnabled: {
                label: "Користи REALITY",
                help: "Прикриј везу као други веб-сајт уместо уобичајеног TLS сертификата.",
            },
            publicKey: { label: "Јавни кључ", help: "Кључ сервера. У линковима претплате означен као pbk." },
            shortId: {
                label: "Кратки ID",
                help: "Кратки идентификатор клијента. У линковима претплате означен као sid.",
            },

            transportType: { label: "Врста", help: "ws, grpc, httpupgrade, xhttp. Оставите празно за обичан TCP." },
            transportPath: { label: "Путања", help: "Путања захтева за WebSocket, HTTPUpgrade и XHTTP." },
            xhttpMode: { label: "XHTTP режим", help: "auto, packet-up, stream-up или stream-one. Оставите празно за auto." },
            grpcService: { label: "gRPC сервис", help: "Назив gRPC сервиса." },
        },

        fragment: {
            label: "Фрагментација",
            help: "Када је искључено, овај сервер се никада не фрагментише, чак ни ако је фрагментација укључена у подешавањима везе.",
        },
        mux: {
            label: "Mux",
            help: "Надјачава глобални прекидач за Mux. Mux никада не ради са XTLS Vision или Hysteria; са XHTTP ради само када је укључен.",
            inherit: "користи глобално подешавање",
            on: "Укључено",
            off: "Искључено",
        },

        chain: {
            label: "Преко сервера",
            help: "Саобраћај прво иде преко изабраног сервера (улазни), а затим преко овог (излазни). Само TCP: Hysteria2 и WireGuard нису подржани као излаз.",
            none: "Нема",
        },

        pin: {
            label: "Не ажурирај из претплате",
            help: "Када је укључено, цела конфигурација је закључана. Када је искључено, ваше измене се примењују преко података провајдера.",
        },
    },

    toast: {
        pingFailed: "Пинговање није успело",
        switchFailed: "Промена сервера није успела",
        switchError: "Грешка при промени сервера",
        openConfigFailed: "Отварање конфигурације није успело",
        saveConfigFailed: "Чување конфигурације није успело",
        saveConfigError: "Грешка при чувању конфигурације",
    },
} satisfies LocaleShape<typeof ru>
