"use client"

import { createContext, useContext } from "react"
import { MESSAGES, type Locale } from "./messages.ts"

export { MESSAGES, type Locale, type Messages } from "./messages.ts"

export const LocaleContext = createContext<Locale>("en")

export const useLocale = () => useContext(LocaleContext)

/** Built-in strings of the current locale. */
export const useMessages = () => MESSAGES[useLocale()]
