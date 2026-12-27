/**
 * Подешавања → главни екран са списком одељака
 * Структура прати ru/settings/menu.ts.
 */
import type ru from "../../ru/settings/menu"
import type { LocaleShape } from "../../../locale-shape"

export default {
    title: "Подешавања",

    appearance: {
        title: "Изглед",
        description: "Тема, фонт, заобљеност углова",
    },
    app: {
        title: "Апликација",
        description: "Језик, покретање, трака, пинг, HWID",
    },
    connection: {
        title: "Веза",
        description: "Режим, DNS, фрагментација",
    },
    analytics: {
        title: "Статистика",
        description: "Саобраћај, време, сервери и апликације",
    },
    logs: {
        title: "Дневници",
        description: "Дневник рада језгра Xray",
    },
    developer: {
        title: "За програмере",
        description: "Алатке за развој и дијагностику",
    },
    about: {
        title: "О апликацији",
        description: "Верзија и информације",
    },
} satisfies LocaleShape<typeof ru>
