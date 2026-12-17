/**
 * Opciones cerradas del formulario de búsqueda. La clave viaja en el formulario
 * y la etiqueta española es la que se guarda en Solicitudes, sea cual sea el
 * idioma del visitante.
 */
export const buyerOptions = {
  operation: {
    buy: { es: 'Comprar', en: 'Buy' },
    rent: { es: 'Alquilar', en: 'Rent' }
  },
  zone: {
    madrid: { es: 'Madrid', en: 'Madrid' },
    tenerife: { es: 'Tenerife', en: 'Tenerife' },
    other: { es: 'Otra zona', en: 'Another area' }
  },
  rooms: {
    any: { es: 'Indiferente', en: 'Any' },
    '1+': { es: '1 o más', en: '1 or more' },
    '2+': { es: '2 o más', en: '2 or more' },
    '3+': { es: '3 o más', en: '3 or more' },
    '4+': { es: '4 o más', en: '4 or more' }
  },
  purpose: {
    move: { es: 'Mudarme a la isla', en: 'Moving to the island' },
    second: { es: 'Segunda residencia', en: 'Second home' },
    invest: { es: 'Inversión', en: 'Investment' }
  }
} as const

export type BuyerOptionGroup = keyof typeof buyerOptions

/** Etiqueta en español de una opción, o cadena vacía si el valor no es válido. */
export function buyerOptionLabel(group: BuyerOptionGroup, value: string): string {
  const options = buyerOptions[group] as Record<string, { es: string; en: string }>
  return Object.hasOwn(options, value) ? options[value].es : ''
}
