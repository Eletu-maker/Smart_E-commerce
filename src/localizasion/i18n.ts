import i18next from "i18next";
import { initReactI18next } from "react-i18next";


const LANGUAGES = {
    en:{},
    fr:{

    }
}

i18next.use(initReactI18next).init({
    resources : LANGUAGES,
    fallbacking: 'en',
    defaultNS: 'translation',
    ns: ['translation'],
    react:{
        useSuspense : false
    },
    interpolation:{
        escapeView: false
    }
})

export default i18next