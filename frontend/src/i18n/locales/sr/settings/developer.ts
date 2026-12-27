/**
 * Подешавања → За програмере (скривени одељак)
 * Структура прати ru/settings/developer.ts.
 */
import type ru from "../../ru/settings/developer"
import type { LocaleShape } from "../../../locale-shape"

export default {
    title: "За програмере",

    emulate: {
        title: "Емулација стања VPN-а",
        description: "Мења изглед дугмета за повезивање без стварне VPN везе. Згодно за проверу анимација.",
        current: "Тренутно стање:",
        note: "Никаква стварна VPN веза се не успоставља нити прекида.",
        status: {
            disconnected: "Није повезано",
            connecting: "Повезивање...",
            connected: "Повезано",
            connectedNoInternet: "Нема интернета",
            disconnecting: "Прекидање...",
            error: "Грешка",
        },
    },

    platform: {
        title: "Симулација платформе",
        description: "Приказује интерфејс другог ОС-а: дугмад прозора, лого. Примењује се одмах.",
        current: "Тренутна платформа:",
        auto: "Аутоматски",
        note: "Поновни клик на активно дугме враћа аутоматско препознавање које пријављује Go.",
    },

    toastDemo: {
        title: "Обавештења",
        description: "Приказује све врсте обавештења ради провере стила, слагања и дугмади.",
        button: {
            success: "Успех",
            error: "Грешка",
            warning: "Упозорење",
            info: "Инфо",
            plain: "Без иконе",
            loadingSuccess: "Учитавање → успех",
            loadingError: "Учитавање → грешка",
            actions: "Са дугмадима",
            long: "Дуг текст",
            burst: "Рафал",
            dismissAll: "Затвори све",
        },
        sample: {
            profileUpdated: "Профил је ажуриран",
            serverSwitchFailed: "Промена сервера није успела",
            subscriptionExpiring: "Претплата истиче за 3 дана",
            subscriptionExpiringHint: "Обновите је код провајдера да задржите приступ.",
            updateAvailable: "Доступно је ажурирање 2.0.2",
            linkCopied: "Линк је копиран",
            updatingProfile: "Ажурирам профил…",
            updateFailed: "Ажурирање није успело",
            updateFailedHint: "Сервер претплате је вратио 502",
            addProfile: "Додати овај профил?",
            addProfileSource: "Извор: example.com",
            add: "Додај",
            profileAdded: "Профил је додат",
            longTitle: "Није успело чување конфигурације за сервер са веома дугачким називом",
            pingFailed: "Пинговање није успело",
        },
    },

    core: {
        title: "Језгро Xray",
        description: "Дијагностика и преглед конфигурације.",
        logs: {
            title: "Дневници језгра",
            description: "Уписује дневник језгра Xray у меморију и core.log. Искључивање одмах ослобађа меморију, што је најуочљивија уштеда.",
        },
        tunLogs: {
            title: "TUN дневници",
            description: "Проширена дијагностика тунела (beam-debug) и датотеке у logs/. Подразумевано је искључено.",
        },
        trace: {
            title: "TRACE бележење",
            description: "Укључује ниво TRACE за Xray. Примењује се при следећем повезивању.",
        },
        reality: {
            title: "REALITY дневници за отклањање грешака",
            description: "Детаљи REALITY руковања за дијагностику. Примењује се при следећем повезивању.",
        },
        config: {
            title: "Тренутна конфигурација",
            description: "Приказује JSON конфигурацију активног профила, спремну за копирање.",
            open: "Отвори",
            dialogTitle: "Конфигурација Xray-а",
            noProfile: "Нема активног профила",
            close: "Затвори",
        },
    },

    danger: {
        title: "Опасна зона",
        description: "Неповратне радње са подацима апликације.",
        reset: {
            title: "Ресетуј све податке",
            description: "Брише све профиле и подешавања. Режим за програмере остаје укључен.",
            button: "Ресетуј",
        },
        disable: {
            title: "Искључи режим за програмере",
            description: "Сакрива овај одељак из подешавања. Да га вратите, кликните на лого 10 пута у одељку О апликацији.",
            button: "Искључи",
        },
    },

    resetDialog: {
        title: "Ресетуј све податке",
        description: "Овим ће бити избрисани <b>сви профили</b> и ресетована подешавања апликације. Ова радња се не може опозвати.",
        resetting: "Ресетовање...",
        confirm: "Да, ресетуј",
    },

    toast: {
        coreLogsFailed: "Промена дневника језгра није успела",
        tunLogsFailed: "Промена TUN дневника није успела",
        logLevelFailed: "Промена нивоа дневника није успела",
        realityFailed: "Промена REALITY дневника није успела",
        emulateFailed: "Емулација није успела",
        resetFailed: "Ресетовање није успело",
    },
} satisfies LocaleShape<typeof ru>
