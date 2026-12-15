import { landingCities, landingPath, type LandingCity, type Locale } from '@/src/i18n'
import type { PublicProperty } from '@/src/lib/content'
import { isNoLongerAvailable } from '@/src/lib/format'

type Operation = 'sale' | 'rent'

type LandingCopy = { title: string; heading: string; description: string; intro: string[] }

/**
 * Textos de las páginas de zona. Son descriptivos y genéricos a propósito:
 * no incluyen cifras de mercado, plazos ni afirmaciones que no se puedan respaldar.
 */
const copy: Record<Locale, Record<LandingCity, Record<'all' | Operation, LandingCopy>>> = {
  es: {
    madrid: {
      all: {
        title: 'Pisos y casas en Madrid',
        heading: 'Viviendas en Madrid',
        description: 'Pisos, áticos y casas en Madrid seleccionados por Viakasa, con asesoramiento legal y financiero en cada operación.',
        intro: [
          'Seleccionamos viviendas en Madrid con criterio: antes de publicar una ficha revisamos la documentación, el estado del inmueble y su precio.',
          'Si compras, te acompañamos en la negociación, la financiación y la firma. Si alquilas, revisamos contigo el contrato y las condiciones.'
        ]
      },
      sale: {
        title: 'Pisos y casas en venta en Madrid',
        heading: 'Viviendas en venta en Madrid',
        description: 'Pisos y casas en venta en Madrid con asesoría inmobiliaria integral: valoración, negociación, hipoteca y notaría.',
        intro: [
          'Comprar en Madrid exige decidir rápido sin perder rigor. Te ayudamos a valorar cada vivienda, revisar cargas y documentación y negociar el precio.',
          'Nuestro equipo legal y financiero te acompaña hasta la firma ante notario, con un único interlocutor durante todo el proceso.'
        ]
      },
      rent: {
        title: 'Pisos en alquiler en Madrid',
        heading: 'Viviendas en alquiler en Madrid',
        description: 'Pisos y casas en alquiler en Madrid con contratos revisados y acompañamiento de Viakasa durante todo el proceso.',
        intro: [
          'Te ayudamos a encontrar vivienda en alquiler en Madrid y a entender cada cláusula del contrato antes de firmar.',
          'Si eres propietario, también gestionamos el alquiler de tu inmueble: selección de inquilinos, contrato y seguimiento.'
        ]
      }
    },
    tenerife: {
      all: {
        title: 'Pisos, casas y villas en Tenerife',
        heading: 'Viviendas en Tenerife',
        description: 'Pisos, casas y villas en Tenerife seleccionados por Viakasa, con asesoramiento legal y financiero en cada operación.',
        intro: [
          'Seleccionamos viviendas en Tenerife tanto para residencia habitual como para segunda residencia, con la documentación revisada antes de publicarlas.',
          'Acompañamos a compradores e inquilinos en cada paso de la operación, con respaldo legal y financiero propio.'
        ]
      },
      sale: {
        title: 'Casas y pisos en venta en Tenerife',
        heading: 'Viviendas en venta en Tenerife',
        description: 'Casas, villas y pisos en venta en Tenerife con asesoría legal, fiscal y financiera hasta la firma.',
        intro: [
          'Comprar en Tenerife tiene particularidades propias de Canarias. Te ayudamos con la valoración, la revisión documental y la financiación.',
          'Coordinamos notaría y registro y te acompañamos hasta la entrega de llaves, con un único interlocutor.'
        ]
      },
      rent: {
        title: 'Viviendas en alquiler en Tenerife',
        heading: 'Viviendas en alquiler en Tenerife',
        description: 'Pisos y casas en alquiler en Tenerife con contratos revisados y acompañamiento de Viakasa.',
        intro: [
          'Te ayudamos a encontrar vivienda en alquiler en Tenerife y a revisar el contrato y sus condiciones antes de firmar.',
          'Si tienes una vivienda en la isla, también nos ocupamos de su gestión y alquiler.'
        ]
      }
    }
  },
  en: {
    madrid: {
      all: {
        title: 'Flats and houses in Madrid',
        heading: 'Homes in Madrid',
        description: 'Flats, penthouses and houses in Madrid selected by Viakasa, with legal and financial guidance on every transaction.',
        intro: [
          'We select homes in Madrid carefully: before a listing goes live we review the paperwork, the condition of the property and its price.',
          'If you are buying, we support you through negotiation, mortgage and completion. If you are renting, we review the tenancy agreement with you.'
        ]
      },
      sale: {
        title: 'Flats and houses for sale in Madrid',
        heading: 'Homes for sale in Madrid',
        description: 'Flats and houses for sale in Madrid with complete property advice: valuation, negotiation, mortgage and notary.',
        intro: [
          'Buying in Madrid means deciding quickly without cutting corners. We help you value each home, check title and charges, and negotiate the price.',
          'Our legal and finance team stays with you until signing before the notary, with a single point of contact throughout.'
        ]
      },
      rent: {
        title: 'Flats to rent in Madrid',
        heading: 'Homes to rent in Madrid',
        description: 'Flats and houses to rent in Madrid, with tenancy agreements reviewed and Viakasa by your side throughout.',
        intro: [
          'We help you find a home to rent in Madrid and make sure you understand every clause before you sign.',
          'If you are a landlord, we can also let and manage your property: tenant selection, contract and follow-up.'
        ]
      }
    },
    tenerife: {
      all: {
        title: 'Flats, houses and villas in Tenerife',
        heading: 'Homes in Tenerife',
        description: 'Flats, houses and villas in Tenerife selected by Viakasa, with legal and financial guidance on every transaction.',
        intro: [
          'We select homes in Tenerife for both main and second residences, with the paperwork reviewed before they are listed.',
          'We support buyers and tenants at every step, backed by our own legal and finance team.'
        ]
      },
      sale: {
        title: 'Houses and flats for sale in Tenerife',
        heading: 'Homes for sale in Tenerife',
        description: 'Houses, villas and flats for sale in Tenerife with legal, tax and finance advice through to completion.',
        intro: [
          'Buying in Tenerife has its own Canary Islands specifics. We help with valuation, document checks and financing.',
          'We coordinate the notary and land registry and stay with you until you receive the keys, with a single point of contact.'
        ]
      },
      rent: {
        title: 'Homes to rent in Tenerife',
        heading: 'Homes to rent in Tenerife',
        description: 'Flats and houses to rent in Tenerife, with tenancy agreements reviewed and Viakasa by your side.',
        intro: [
          'We help you find a home to rent in Tenerife and review the tenancy agreement and its terms before you sign.',
          'If you own a home on the island, we can also manage and let it for you.'
        ]
      }
    }
  }
}

export function isLandingCity(value: string): value is LandingCity {
  return value in landingCities
}

export function landingCopy(locale: Locale, city: LandingCity, operation?: Operation | null) {
  return copy[locale][city][operation || 'all']
}

/** Fichas de una zona: sólo las vigentes (las vendidas o alquiladas no se listan aquí). */
export function landingProperties(properties: PublicProperty[], city: LandingCity, operation?: Operation | null) {
  return properties.filter(
    (property) =>
      property.city === landingCities[city] &&
      (!operation || property.operation === operation) &&
      !isNoLongerAvailable(property.commercialStatus)
  )
}

/** Todas las páginas de zona (para el sitemap). */
export function allLandings() {
  const cities = Object.keys(landingCities) as LandingCity[]
  return cities.flatMap((city) => [null, 'sale' as const, 'rent' as const].map((operation) => ({ city, operation })))
}

export { landingPath }
