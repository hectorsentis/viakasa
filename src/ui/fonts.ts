import { League_Spartan, Lora, Mulish } from 'next/font/google'

// next/font las descarga al compilar y las sirve desde el propio dominio. Un
// `@import` de Google Fonts en globals.css no sirve: Next lo descarta.
const brand = League_Spartan({ subsets: ['latin'], display: 'swap', variable: '--font-league-spartan' })
const serif = Lora({ subsets: ['latin'], display: 'swap', variable: '--font-lora' })
const sans = Mulish({ subsets: ['latin'], display: 'swap', variable: '--font-mulish' })

/** Clases para <html>: definen las variables que usa globals.css. */
export const fontVariables = `${brand.variable} ${serif.variable} ${sans.variable}`
