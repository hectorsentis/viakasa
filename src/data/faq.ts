import { intentHref, route, type Locale } from '@/src/i18n'

export type FaqItem = {
  question: string
  answer: string
  link?: { label: string; href: string }
}

type FaqContent = { id: string; title: string; lead: string; cta: string; items: FaqItem[] }

/** Ancla de la sección de preguntas frecuentes en la home de cada idioma. */
export const faqAnchor: Record<Locale, string> = { es: 'preguntas-frecuentes', en: 'faq' }

/**
 * Preguntas frecuentes de la home. Sin honorarios, plazos ni cifras: sólo
 * afirmaciones sobre el servicio confirmadas por Viakasa.
 */
export const faq: Record<Locale, FaqContent> = {
  es: {
    id: faqAnchor.es,
    title: 'Mucho más que un agente que enseña casas',
    lead: 'Detrás de Viakasa hay un despacho de abogados de prestigio. Al contratar con nosotros tienes un servicio completo: inmobiliario, legal y financiero, con un único interlocutor.',
    cta: 'Cuéntanos tu caso',
    items: [
      {
        question: '¿Qué diferencia a Viakasa de una inmobiliaria tradicional?',
        answer:
          'Que enseñar la casa es solo una parte del trabajo. Contamos con el respaldo de un despacho de abogados de prestigio y te acompañamos en toda la operación: búsqueda o valoración, negociación, revisión legal, financiación y firma. Tratas siempre con la misma persona, que coordina a los demás.'
      },
      {
        question: '¿Qué hace el despacho de abogados en mi operación?',
        answer:
          'Revisa la documentación de la vivienda, comprueba su titularidad y sus cargas, y prepara o revisa los contratos antes de que firmes. Si algo no está claro, te lo explicamos para que decidas con toda la información.'
      },
      {
        question: '¿Qué incluye el acompañamiento integral?',
        answer:
          'Si compras, te ayudamos a encontrar la vivienda, negociar, estudiar la hipoteca y preparar la notaría y el registro. Si vendes, nos ocupamos de la valoración, la promoción, las visitas, la negociación y la firma. Al empezar te detallamos qué servicios incluye tu caso.'
      },
      {
        question: 'Estoy buscando casa y no veo ninguna que me encaje. ¿Podéis ayudarme?',
        answer:
          'Sí. Déjanos tu búsqueda con la zona, el presupuesto y lo que necesitas, y un asesor se pondrá en contacto contigo para ayudarte a encontrarla.',
        link: { label: 'Contar qué busco', href: route('es', 'search') }
      },
      {
        question: 'Vivo fuera de España y quiero comprar en Tenerife. ¿Podéis ayudarme?',
        answer:
          'Sí, y sin que tengas que viajar para cada paso: visitas por videollamada, NIE, revisión legal, firma mediante poder y ayuda después de la compra, también en inglés.',
        link: { label: 'Comprar en Tenerife desde fuera', href: route('es', 'international') }
      },
      {
        question: '¿Me ayudáis con la hipoteca?',
        answer:
          'Sí. Estudiamos tu situación y te ayudamos a comparar opciones adaptadas a tu perfil. La concesión y las condiciones finales dependen siempre de cada banco.'
      },
      {
        question: 'Quiero vender mi casa. ¿Por dónde empiezo?',
        answer:
          'Por una valoración gratuita y sin compromiso. Con ella te proponemos un precio realista, revisamos la documentación necesaria y te explicamos los siguientes pasos.',
        link: { label: 'Pedir valoración', href: intentHref('es', 'sell') }
      },
      {
        question: '¿También gestionáis alquileres?',
        answer:
          'Sí. Si eres propietario, nos ocupamos de la selección de inquilinos, el contrato y el seguimiento. Si buscas alquiler, te ayudamos a encontrar vivienda y revisamos el contrato contigo antes de firmar.'
      },
      {
        question: '¿En qué zonas trabajáis?',
        answer:
          'Nuestras sedes están en Madrid y Santa Cruz de Tenerife. Si tu vivienda o tu búsqueda está en otra zona de España, cuéntanos tu caso y te diremos cómo podemos ayudarte.'
      }
    ]
  },
  en: {
    id: faqAnchor.en,
    title: 'Much more than an agent who shows you homes',
    lead: 'Viakasa is backed by a prestigious law firm. When you work with us you get a complete service covering property, legal and financial matters, with a single point of contact.',
    cta: 'Tell us about your case',
    items: [
      {
        question: 'How is Viakasa different from a traditional estate agency?',
        answer:
          'Showing you the home is only part of the job. We are backed by a prestigious law firm and stay with you throughout the transaction: search or valuation, negotiation, legal checks, financing and signing. You always deal with the same person, who coordinates everyone else.'
      },
      {
        question: 'What does the law firm do in my transaction?',
        answer:
          'It reviews the property’s paperwork, checks ownership and any charges against it, and drafts or reviews the contracts before you sign. If anything is unclear, we explain it so you can decide with all the facts.'
      },
      {
        question: 'What does end-to-end support include?',
        answer:
          'If you are buying, we help you find the home, negotiate, assess your mortgage and prepare for the notary and land registry. If you are selling, we handle the valuation, marketing, viewings, negotiation and signing. At the outset we set out exactly which services your case includes.'
      },
      {
        question: 'I am looking for a home and nothing listed suits me. Can you help?',
        answer: 'Yes. Tell us the area, your budget and what you need, and an adviser will contact you to help you find it.',
        link: { label: 'Tell us what you need', href: route('en', 'search') }
      },
      {
        question: 'I live outside Spain and want to buy in Tenerife. Can you help?',
        answer:
          'Yes, without you having to travel for every step: video viewings, NIE, legal checks, signing by power of attorney and help after you buy, all in English.',
        link: { label: 'Buying in Tenerife from abroad', href: route('en', 'international') }
      },
      {
        question: 'Can you help me with a mortgage?',
        answer:
          'Yes. We look at your circumstances and help you compare options suited to you. Approval and final terms always depend on each bank.'
      },
      {
        question: 'I want to sell my home. Where do I start?',
        answer:
          'With a free, no-obligation valuation. We use it to suggest a realistic price, review the documents you need and explain the next steps.',
        link: { label: 'Request a valuation', href: intentHref('en', 'sell') }
      },
      {
        question: 'Do you also manage rentals?',
        answer:
          'Yes. If you are a landlord, we take care of tenant selection, the contract and follow-up. If you are looking to rent, we help you find a home and review the contract with you before you sign.'
      },
      {
        question: 'Which areas do you cover?',
        answer:
          'Our offices are in Madrid and Santa Cruz de Tenerife. If your property or search is elsewhere in Spain, tell us about it and we will explain how we can help.'
      }
    ]
  }
}
