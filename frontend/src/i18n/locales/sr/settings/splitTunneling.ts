/**
 * Усмеравање, режим Easy: спискови апликација, домена и IP адреса
 * Структура прати ru/settings/splitTunneling.ts.
 */
import type ru from "../../ru/settings/splitTunneling"
import type { LocaleShape } from "../../../locale-shape"

export default {
    title: "Усмеравање",
    enabled: "Укључено",
    disabled: "Искључено",

    mode: {
        exclude: "Директно",
        include: "Преко VPN-а",
        excludeHint: "Наведене ставке иду директно, а све остало остаје преко VPN-а.",
        includeHint: "Наведене ставке иду преко VPN-а, а све остало заобилази тунел.",
    },

    tabs: {
        apps: "Апликације",
        domains: "Домени",
        ips: "IP адресе",
    },

    input: {
        processes: "Процеси",
        processesHint: "Изабери из покренутих процеса",
        file: "Датотека",
        pickApp: "Изабери апликацију (.app)",
        pickExe: "Изабери .exe датотеку",
        domainHelp: "Можете додати одређени домен (example.com), шаблон (*.example.com) или целу зону (*.com).",
        ipPlaceholder: "8.8.8.8 или 10.0.0.0/8",
        ipHelp: "Можете додати једну IP адресу или целу подмрежу.",
        remove: "Уклони",
    },

    empty: {
        apps: "Нема додатих апликација",
        domains: "Нема додатих домена",
        ips: "Нема додатих IP адреса",
    },

    conflict: {
        title: "Сукоб са усмеравањем провајдера",
        intro: "Ова правила шаљу кроз VPN саобраћај за који је провајдер одредио да буде",
        toBlock: " блокиран",
        toDirect: " усмерен директно",
        more: " и још {{count}}",
        outro: "То може да открије IP адресе сервера.",
    },

    toast: {
        loadFailed: "Учитавање подешавања није успело",
        processesFailed: "Учитавање покренутих процеса није успело",
        error: "Грешка",
        saveFailed: "Чување није успело",
        filePickerFailed: "Отварање избора датотеке није успело",
    },
} satisfies LocaleShape<typeof ru>
