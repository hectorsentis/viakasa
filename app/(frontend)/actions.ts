'use server'

import { buyerOptionLabel } from '@/src/data/buyerSearch'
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

/** Búsqueda de vivienda. Se guarda siempre en español, sea cual sea el idioma del visitante. */
export async function submitBuyerSearch(_state: ContactState, formData: FormData): Promise<ContactState> {
  const en = formData.get('locale') === 'en'
  const sent = { ok: true, message: en ? 'We will contact you within 24 hours.' : 'Te contactaremos en menos de 24 horas.' }
  const text = (key: string, max: number) => String(formData.get(key) || '').trim().slice(0, max)

  if (text('website', 200)) return sent

  const international = formData.get('variant') === 'international'
  const name = text('name', 120)
  const email = text('email', 160)
  const operation = buyerOptionLabel('operation', text('operation', 20))
  const zone = buyerOptionLabel('zone', text('zone', 20))
  const purpose = buyerOptionLabel('purpose', text('purpose', 20))
  const rooms = buyerOptionLabel('rooms', text('rooms', 20))

  if (!name || !email) {
    return { ok: false, message: en ? 'Please provide your name and email so we can contact you.' : 'Indica tu nombre y email para que podamos contactar contigo.' }
  }
  if (!rooms || (international ? !purpose : !operation || !zone)) {
    return { ok: false, message: en ? 'Please check the options you selected and try again.' : 'Revisa las opciones elegidas e inténtalo de nuevo.' }
  }

  const lines = [
    international ? `País de residencia: ${text('country', 80) || 'No indicado'}` : '',
    international ? `Finalidad: ${purpose}` : '',
    `Presupuesto máximo: ${text('budget', 80) || 'No indicado'}`,
    `Habitaciones: ${rooms}`,
    en ? 'Idioma: inglés' : '',
    text('details', 2000) ? `Detalles: ${text('details', 2000)}` : ''
  ].filter(Boolean)

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'leads',
      data: {
        name,
        email,
        phone: text('phone', 40),
        interest: international ? 'Comprador internacional · Tenerife' : `Busco casa · ${operation} · ${zone}`,
        message: lines.join('\n'),
        source: 'contact'
      }
    })
    return sent
  } catch (error) {
    console.error('No se pudo guardar una búsqueda de vivienda', error)
    return {
      ok: false,
      message: en ? 'We could not send your search just now. Please try again, or call or email us.' : 'No hemos podido enviar tu búsqueda ahora mismo. Inténtalo de nuevo, o llámanos o escríbenos por email.'
    }
  }
}
