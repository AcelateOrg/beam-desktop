/**
 * Подешавања → Изглед
 * Структура прати ru/settings/appearance.ts.
 */
import type ru from "../../ru/settings/appearance"
import type { LocaleShape } from "../../../locale-shape"

export default {
    title: "Изглед",

    themes: {
        title: "Теме",
        description: "Изаберите изглед апликације или направите свој.",
        builtinSection: "Уграђене",
        customSection: "Прилагођене",
        wallpaper: "Са позадине",
        newTheme: "Нова тема",
        edit: "Уреди тему „{{name}}“",
        delete: "Избриши тему „{{name}}“",
        collapse: "Прикажи мање",
        showMore: "Прикажи више",

        builtin: {
            system: { label: "Системска", description: "Прати изглед оперативног система." },
            light: { label: "Светла", description: "Класична светла тема Прдима." },
            dark: { label: "Тамна", description: "Класична тамна тема Прдима." },
            amoled: { label: "AMOLED", description: "Потпуно црна позадина за OLED екране." },
            cosmic: { label: "Космичка", description: "Дубока позадина са тиркизним акцентом." },
            purple: { label: "Љубичаста", description: "Баршунаста љубичаста са неонским акцентом." },
            blue: { label: "Плава", description: "Мека тегет, као у уређивачу кода." },
            slate: { label: "Шкриљац", description: "Хладна сива са трагом плаве." },
            stone: { label: "Камен", description: "Топли графит са мирним контрастом." },
            emerald: { label: "Смарагд", description: "Дубока зелена са смарагдним акцентом." },
            sunset: { label: "Залазак", description: "Топли ћилибар са наранџастим детаљима." },
            nord: { label: "Норд", description: "Арктичка сива са леденоплавим акцентом." },
            rose: { label: "Ружа", description: "Ружичасти подтон са јаркоружичастим акцентом." },
            mocha: { label: "Catppuccin Mocha", description: "Пастелна тамна палета са акцентом лаванде." },
            latte: { label: "Catppuccin Latte", description: "Светли пастели са љубичастим акцентом." },
            dracula: { label: "Дракула", description: "Класична тамна тема са љубичастим акцентом." },
            tokyo: { label: "Токијска ноћ", description: "Ноћни индиго са плавим неоном." },
            gruvbox: { label: "Gruvbox", description: "Топли ретро графит са жутим акцентом." },
        },
    },

    editor: {
        titleNew: "Нова тема",
        titleEdit: "Уреди тему",
        description: "Изаберите акцент и позадину, а остатак палете се генерише аутоматски.",
        defaultName: "Моја тема",
        name: "Назив",
        section: "Одељак",
        create: "Направи тему",

        tab: {
            accent: "Акцент",
            surface: "Позадина",
        },

        accentColor: "Боја акцента",
        quickPick: "Брзи избор",
        saturationBrightness: "Засићеност и осветљеност",
        hue: "Нијанса",

        base: {
            title: "Основа",
            dark: "Тамна",
            light: "Светла",
            amoled: "AMOLED",
        },

        surface: {
            title: "Тон позадине",
            fromAccent: "Уз акцент",
            custom: "Прилагођено",
        },

        depth: {
            title: "Дубина",
            aria: "Дубина позадине",
            deeper: "Тамније",
            lighter: "Светлије",
            amoledHint: "AMOLED позадина је увек црна.",
        },

        saturation: {
            title: "Засићеност",
            aria: "Засићеност позадине",
            amoledHint: "Утиче само на картице и меније.",
        },

        palette: {
            title: "Палета",
            background: "Позадина",
            sidebar: "Бочна трака",
            card: "Картице",
            hover: "Прелаз",
            border: "Ивице",
            accent: "Акцент",
        },

        preview: {
            usage: "19 од 50 ГБ · 23 дана",
            search: "Претражи сервере…",
            connect: "Повежи се",
        },
    },

    accent: {
        title: "Боја акцента",
        description: "Дугмад, истицања и графикони. Тема остаје иста.",
        fromTheme: "Подразумевано за тему",
        custom: "Прилагођена боја",
        done: "Готово",
        wallpaperHint: "„Са позадине“ узима акцент са слике.",
        customThemeHint: "Прилагођене теме мењају акцент у уређивачу тема.",
    },

    backdrop: {
        title: "Позадинска слика",
        description: "Слика иза интерфејса.",
        off: "Искључено",
        wallpaper: "Позадина система",
        wallpaperMissing: "Позадина није пронађена",
        photo: "Ваша слика",
        replace: "Замени",
        remove: "Уклони",
        blur: "Замућење",
        brightness: "Осветљеност",
        density: "Непрозирност панела",
        resetSliders: "Врати клизаче",
        matchColors: "Усклади боје",

        style: {
            content: "Стаклени мени",
            sidebar: "Тамни мени",
        },

        error: {
            change: "Промена позадине није успела",
            save: "Чување позадине није успело",
            upload: "Отпремање слике није успело",
            remove: "Уклањање слике није успело",
            savePhoto: "Чување слике није успело",
            readPhoto: "Читање слике није успело",
            unsupportedFormat: "Овај формат слике није подржан",
            processPhoto: "Обрада слике није успела",
            appOnly: "Доступно само у десктоп апликацији",
        },
    },

    font: {
        title: "Фонт интерфејса",
        description: "Фонт који се користи за текст у целој апликацији.",
        sample: "Здраво",
        custom: "Прилагођени фонт",
        customHint: "TTF, OTF, WOFF, WOFF2, до 10 МБ",
        delete: "Избриши фонт „{{name}}“",
    },

    radius: {
        title: "Заобљеност углова",
        description: "Колико су заобљени дугмад, картице и остали елементи.",
        small: "Мала",
        medium: "Средња",
        large: "Велика",
        round: "Округло",
    },

    animation: {
        title: "Прелази",
        description: "Стил анимације при пребацивању картица и страница.",
        slide: { label: "Клизање", description: "Здесна" },
        slideUp: { label: "Подизање", description: "Одоздо" },
        fade: { label: "Појављивање", description: "Глатко" },
        none: { label: "Без прелаза", description: "Одмах" },
    },

    toast: {
        fontTooLarge: "Датотека фонта је већа од 10 МБ",
        fontReadFailed: "Читање фонта није успело",
        fontFormats: "Подржани формати: TTF, OTF, WOFF и WOFF2",
        fontSaveFailed: "Чување фонта није успело",
        fontAdded: "Фонт „{{name}}“ је додат",
        fontDeleteFailed: "Брисање фонта није успело",
        themeSaveFailed: "Чување теме није успело",
        themeDeleteFailed: "Брисање теме није успело",
        themeDeleted: "Тема „{{name}}“ је избрисана",
        undo: "Опозови",
    },
} satisfies LocaleShape<typeof ru>
