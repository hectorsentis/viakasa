'use server'

import { leadOptionLabel } from '@/src/data/leadOptions'
import { getPayloadClient } from '@/src/lib/payload'

type ContactState = {
  ok: boolean
  message: string
}

export async function submitLead(_state: ContactState, formData: FormData): Promise<ContactState> {
  const en = formData.get('locale') === 'en'
  const honeypot = String(formData.get('website') || '').trim()
  if (honeypot) {
    return { ok: true, message: en ? 'Request sent. We will contact you within 24 hours.' : 'Solicitud enviada. Te contactaremos en menos de 24 horas.' }
  }

  const name = String(formData.get('name') || '').trim()
  const email = String(formData.get('email') || '').trim()
  const phone = String(formData.get('phone') || '').trim()
  const interest = String(formData.get('interest') || '').trim()
  const message = String(formData.get('message') || '').trim()
  const property = String(formData.get('property') || '').trim()

  if (!name || !email) {
    return { ok: false, message: en ? 'Please provide your name and email so we can contact you.' : 'Indica tu nombre y email para que podamos contactar contigo.' }
  }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'leads',
      data: {
        name,
        email,
        phone,
        interest,
        message,
        property: property ? Number(property) : undefined,
        source: property ? 'property' : 'contact'
      }
    })
    return { ok: true, message: en ? 'Request sent. We will contact you within 24 hours.' : 'Solicitud enviada. Te contactaremos en menos de 24 horas.' }
  } catch {
    return {
      ok: false,
      message: en ? 'We could not send your request just now. Please call or email us and we will help right away.' : 'No hemos podido enviar la solicitud ahora mismo. Llámanos o escríbenos por email y te atenderemos enseguida.'
    }
  }
}

type LeadInput = { interest: string; source: 'contact' | 'valuation'; lines: string[] }

/**
 * Parte común de los formularios de compra y venta: honeypot, contacto,
 * guardado y mensajes. `build` devuelve null si alguna opción no es válida.
 * El contenido se guarda en español, sea cual sea el idioma del visitante.
 */
async function submitIntent(formData: FormData, build: (text: (key: string, max: number) => string) => LeadInput | null): Promise<ContactState> {
  const en = formData.get('locale') === 'en'
  const sent = { ok: true, message: en ? 'We will contact you within 24 hours.' : 'Te contactaremos en menos de 24 horas.' }
  const text = (key: string, max: number) => String(formData.get(key) || '').trim().slice(0, max)

  if (text('website', 200)) return sent

  const name = text('name', 120)
  const email = text('email', 160)
  if (!name || !email) {
    return { ok: false, message: en ? 'Please provide your name and email so we can contact you.' : 'Indica tu nombre y email para que podamos contactar contigo.' }
  }
  const lead = build(text)
  if (!lead) {
    return { ok: false, message: en ? 'Please check the options you selected and try again.' : 'Revisa las opciones elegidas e inténtalo de nuevo.' }
  }

  const details = text('details', 2000)
  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'leads',
      data: {
        name,
        email,
        phone: text('phone', 40),
        interest: lead.interest,
        message: [...lead.lines, en ? 'Idioma: inglés' : '', details ? `Detalles: ${details}` : ''].filter(Boolean).join('\n'),
        source: lead.source
      }
    })
    return sent
  } catch (error) {
    console.error('No se pudo guardar una solicitud de compra o venta', error)
    return {
      ok: false,
      message: en ? 'We could not send your request just now. Please try again, or call or email us.' : 'No hemos podido enviar tu solicitud ahora mismo. Inténtalo de nuevo, o llámanos o escríbenos por email.'
    }
  }
}

export async function submitBuyerSearch(_state: ContactState, formData: FormData): Promise<ContactState> {
  return submitIntent(formData, (text) => {
    const international = text('variant', 20) === 'international'
    const operation = leadOptionLabel('operation', text('operation', 20))
    const zone = leadOptionLabel('zone', text('zone', 20))
    const purpose = leadOptionLabel('purpose', text('purpose', 20))
    const rooms = leadOptionLabel('rooms', text('rooms', 20))
    if (!rooms || (international ? !purpose : !operation || !zone)) return null
    return {
      interest: international ? 'Comprador internacional · Tenerife' : `Busco casa · ${operation} · ${zone}`,
      source: 'contact',
      lines: [
        ...(international ? [`País de residencia: ${text('country', 80) || 'No indicado'}`, `Finalidad: ${purpose}`] : []),
        `Presupuesto máximo: ${text('budget', 80) || 'No indicado'}`,
        `Habitaciones: ${rooms}`
      ]
    }
  })
}

export async function submitSellerRequest(_state: ContactState, formData: FormData): Promise<ContactState> {
  return submitIntent(formData, (text) => {
    const homeType = leadOptionLabel('homeType', text('homeType', 20))
    const zone = leadOptionLabel('zone', text('zone', 20))
    const timing = leadOptionLabel('timing', text('timing', 20))
    if (!homeType || !zone || !timing) return null
    return {
      interest: `Quiero vender · ${homeType} · ${zone}`,
      source: 'valuation',
      lines: [
        `Dirección o barrio: ${text('address', 160) || 'No indicado'}`,
        `Superficie (m²): ${text('area', 20) || 'No indicada'}`,
        `Cuándo: ${timing}`
      ]
    }
  })
}
