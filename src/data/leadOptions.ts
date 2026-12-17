/**
 * Opciones cerradas de los formularios de compra y venta. La clave viaja en el formulario
 * y la etiqueta española es la que se guarda en Solicitudes, sea cual sea el
 * idioma del visitante.
 */
export const leadOptions = {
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
  homeType: {
    flat: { es: 'Piso', en: 'Flat' },
    house: { es: 'Casa o chalet', en: 'House or villa' },
    other: { es: 'Otro inmueble', en: 'Other' }
  },
  timing: {
    soon: { es: 'Cuanto antes', en: 'As soon as possible' },
    months: { es: 'En unos meses', en: 'In a few months' },
    value: { es: 'Solo quiero saber su valor', en: 'I just want to know its value' }
  },
  purpose: {
    move: { es: 'Mudarme a la isla', en: 'Moving to the island' },
    second: { es: 'Segunda residencia', en: 'Second home' },
    invest: { es: 'Inversión', en: 'Investment' }
  }
} as const

export type LeadOptionGroup = keyof typeof leadOptions

/** Etiqueta en español de una opción, o cadena vacía si el valor no es válido. */
export function leadOptionLabel(group: LeadOptionGroup, value: string): string {
  const options = leadOptions[group] as Record<string, { es: string; en: string }>
  return Object.hasOwn(options, value) ? options[value].es : ''
}
