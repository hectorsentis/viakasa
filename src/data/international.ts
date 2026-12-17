import type { FaqItem } from '@/src/data/faq'
import type { Locale } from '@/src/i18n'

type InternationalContent = {
  metaTitle: string
  metaDescription: string
  breadcrumb: string
  title: string
  text: string
  primaryCta: string
  whatsappCta: string
  whatsappMessage: string
  imageAlt: string
  stepsTitle: string
  steps: Array<{ title: string; text: string }>
  faqTitle: string
  faqLead: string
  faq: FaqItem[]
  formTitle: string
  formText: string
  homesTitle: string
  /** Enlace desde las páginas de Tenerife y «Busco casa». */
  teaser: string
  teaserLink: string
}

/**
 * Compradores que viven fuera y quieren comprar en Tenerife. Sin tipos
 * impositivos ni plazos (cambian); las dudas legales remiten al despacho.
 */
export const international: Record<Locale, InternationalContent> = {
  es: {
    metaTitle: 'Comprar casa en Tenerife desde el extranjero',
    metaDescription:
      'Compra tu casa en Tenerife aunque vivas fuera: visitas por videollamada, NIE, revisión legal, firma mediante poder y ayuda tras la compra.',
    breadcrumb: 'Comprar en Tenerife',
    title: 'Tu casa en Tenerife, estés donde estés',
    text: '¿Te mudas a la isla o buscas una segunda residencia? Encontramos la vivienda, nuestro despacho de abogados la revisa y nos ocupamos de los trámites, también en inglés.',
    primaryCta: 'Planificar mi compra',
    whatsappCta: 'Preguntar por WhatsApp',
    whatsappMessage: 'Hola, me interesa comprar una vivienda en Tenerife.',
    imageAlt: 'Casas junto al mar frente a los acantilados de Los Gigantes, en Tenerife',
    stepsTitle: 'Cómo compras sin estar aquí',
    steps: [
      { title: 'Definimos tu búsqueda', text: 'Cuéntanos cómo quieres vivir en la isla, tu presupuesto y tus plazos.' },
      { title: 'Visitas sin viajar', text: 'Te enseñamos las viviendas por videollamada para que solo viajes a ver las que merecen la pena.' },
      { title: 'El despacho lo revisa todo', text: 'Titularidad, cargas, documentación y contratos, antes de que comprometas tu dinero.' },
      { title: 'Resolvemos los trámites', text: 'Te ayudamos a obtener el NIE y, si no puedes venir, a firmar mediante poder notarial.' },
      { title: 'Seguimos después de las llaves', text: 'Suministros, cuenta bancaria y cuidado o alquiler de la vivienda cuando no estés.' }
    ],
    faqTitle: 'Lo que conviene saber antes de comprar',
    faqLead: 'Cada caso tiene sus matices. Estas son dudas habituales al comprar desde fuera.',
    faq: [
      {
        question: '¿Puedo comprar en España si no soy residente?',
        answer:
          'Sí. Los no residentes pueden comprar vivienda en España. Necesitarás un NIE, y algunos terrenos y zonas tienen requisitos adicionales según tu nacionalidad. El despacho lo comprueba antes de que te comprometas.'
      },
      {
        question: '¿Comprar una casa me da la residencia?',
        answer:
          'No, la compra no da por sí sola derecho a residir en España. Si quieres mudarte, nuestros abogados te explican las opciones según tu nacionalidad y tu situación.'
      },
      {
        question: '¿Qué gastos debo prever además del precio?',
        answer:
          'Impuestos de la compra, notaría, registro y honorarios, además de los impuestos anuales como propietario. Te damos una estimación para tu caso antes de decidir.'
      },
      {
        question: '¿Puedo alquilarla a turistas?',
        answer:
          'No siempre. Depende de la normativa canaria vigente, del ayuntamiento y de la comunidad de propietarios. Si es importante para ti, dínoslo al principio y lo comprobamos antes de comprar.'
      }
    ],
    formTitle: 'Cuéntanos qué casa imaginas',
    formText: 'Con estos datos un asesor prepara tu búsqueda y te explica los siguientes pasos. Sin compromiso.',
    homesTitle: 'En venta ahora en Tenerife',
    teaser: '¿Vives fuera de España?',
    teaserLink: 'Así te ayudamos a comprar en Tenerife'
  },
  en: {
    metaTitle: 'Buying property in Tenerife as a foreigner',
    metaDescription:
      'Buy your home in Tenerife from abroad: video viewings, NIE, legal checks by our law firm, signing by power of attorney and help after you buy.',
    breadcrumb: 'Buying in Tenerife',
    title: 'Your home in Tenerife, handled from wherever you are',
    text: 'Moving to the island or buying a second home? We find the property, our law firm checks it and we take care of the paperwork, in English.',
    primaryCta: 'Plan my purchase',
    whatsappCta: 'Ask on WhatsApp',
    whatsappMessage: 'Hello, I am interested in buying a home in Tenerife.',
    imageAlt: 'Seaside houses facing the cliffs of Los Gigantes, Tenerife',
    stepsTitle: 'How you buy without being here',
    steps: [
      { title: 'We define your search', text: 'Tell us how you want to live on the island, your budget and your timing.' },
      { title: 'You view without travelling', text: 'We show you the homes by video call, so you only fly over for the ones worth seeing.' },
      { title: 'The law firm checks everything', text: 'Ownership, charges, paperwork and contracts, before you commit any money.' },
      { title: 'We deal with the formalities', text: 'We help you get your NIE (foreigner’s ID number) and, if you cannot be here, sign through a power of attorney.' },
      { title: 'We stay after the keys', text: 'Utilities, bank account and looking after or letting the home while you are away.' }
    ],
    faqTitle: 'What to know before you buy',
    faqLead: 'Every case is different. These are common questions when buying from abroad.',
    faq: [
      {
        question: 'Can I buy in Spain if I am not a resident?',
        answer:
          'Yes. Non-residents can buy property in Spain. You will need an NIE, and some plots and locations carry extra requirements depending on your nationality. The law firm checks this before you commit.'
      },
      {
        question: 'Does buying a home give me residency?',
        answer:
          'No, buying a home does not in itself give you the right to live in Spain. If you plan to move, our lawyers will explain the options for your nationality and circumstances.'
      },
      {
        question: 'What costs should I budget for besides the price?',
        answer:
          'Purchase taxes, notary, land registry and professional fees, plus yearly taxes as an owner. We give you an estimate for your specific purchase before you decide.'
      },
      {
        question: 'Can I let the home to holidaymakers?',
        answer:
          'Not always. It depends on current Canary Islands rules, the local council and the building’s owners’ association. If it matters to you, tell us at the start and we will check it before you buy.'
      }
    ],
    formTitle: 'Tell us about the home you have in mind',
    formText: 'An adviser will use these details to prepare your search and explain the next steps. No obligation.',
    homesTitle: 'For sale now in Tenerife',
    teaser: 'Living outside Spain?',
    teaserLink: 'See how we help you buy in Tenerife'
  }
}
