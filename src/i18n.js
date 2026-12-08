import { createContext, useContext } from 'react'
export const LangCtx = createContext({ lang: 'pt', T: {}, setLang() {} })
export const useLang = () => useContext(LangCtx)
