import type { CollectionConfig } from 'payload'

import { isOwner } from '../access'
import { revalidateSettings } from '../lib/revalidate'

export const SiteSettings: CollectionConfig = {
  slug: 'site-settings',
  labels: {
    singular: 'Ajustes del sitio',
    plural: 'Ajustes del sitio'
  },
  access: {
    create: isOwner,
    delete: isOwner,
    read: () => true,
    update: isOwner
  },
  admin: {
    defaultColumns: ['siteName', 'phone', 'email'],
    useAsTitle: 'siteName'
  },
  hooks: {
    afterChange: [() => revalidateSettings()]
  },
  fields: [
    { name: 'siteName', type: 'text', label: 'Nombre del sitio', defaultValue: 'Viakasa', required: true },
    { name: 'tagline', type: 'text', label: 'Lema', defaultValue: 'La vía directa a tu casa' },
    { name: 'taglineEn', type: 'text', label: 'Tagline (English)', defaultValue: 'The direct route to your home' },
    { name: 'heroTitle', type: 'text', label: 'Título principal', defaultValue: 'La vía directa a tu casa' },
    { name: 'heroTitleEn', type: 'text', label: 'Main title (English)', defaultValue: 'The direct route to your home' },
    {
      name: 'heroText',
      type: 'textarea',
      label: 'Texto principal',
      defaultValue:
        'Asesoría inmobiliaria integral: compra, venta, gestión legal y financiera con un único interlocutor de confianza.'
    },
    {
      name: 'heroTextEn',
      type: 'textarea',
      label: 'Main text (English)',
      defaultValue: 'Complete property advisory for buying, selling, legal services and finance, with one trusted point of contact.'
    },
    { name: 'heroImage', type: 'upload', label: 'Imagen principal', relationTo: 'media' },
    { name: 'phone', type: 'text', label: 'Teléfono', defaultValue: '600 123 450' },
    { name: 'email', type: 'email', label: 'Email', defaultValue: 'info@viakasa.es' },
    { name: 'offices', type: 'text', label: 'Sedes', defaultValue: 'Madrid · Santa Cruz de Tenerife' },
    { name: 'officesEn', type: 'text', label: 'Offices (English)', defaultValue: 'Madrid · Santa Cruz de Tenerife' },
    { name: 'footerText', type: 'textarea', label: 'Texto de pie', defaultValue: 'Tu asesoría inmobiliaria de confianza.' },
    { name: 'footerTextEn', type: 'textarea', label: 'Footer text (English)', defaultValue: 'Your trusted property advisers.' },
    { name: 'primaryCta', type: 'text', label: 'CTA principal', defaultValue: 'Ver propiedades' },
    { name: 'primaryCtaEn', type: 'text', label: 'Primary CTA (English)', defaultValue: 'View properties' },
    { name: 'secondaryCta', type: 'text', label: 'CTA secundario', defaultValue: 'Valoración gratuita' },
    { name: 'secondaryCtaEn', type: 'text', label: 'Secondary CTA (English)', defaultValue: 'Free valuation' },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Redes sociales',
      admin: {
        description: 'Perfiles oficiales (Instagram, LinkedIn, Idealista…). Se declaran a Google como perfiles de la empresa.'
      },
      fields: [
        { name: 'label', type: 'text', label: 'Nombre', required: true },
        { name: 'url', type: 'text', label: 'URL', required: true }
      ]
    },
    {
      name: 'officeLocations',
      type: 'array',
      label: 'Oficinas (SEO local)',
      admin: {
        description:
          'Datos reales de cada oficina, iguales a los del Perfil de Empresa en Google. Se publican como datos estructurados; deja vacío lo que no sepas.'
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Nombre', required: true, admin: { width: '50%', placeholder: 'Viakasa Madrid' } },
            { name: 'telephone', type: 'text', label: 'Teléfono', admin: { width: '50%' } }
          ]
        },
        {
          type: 'row',
          fields: [
            { name: 'streetAddress', type: 'text', label: 'Dirección', admin: { width: '50%' } },
            { name: 'postalCode', type: 'text', label: 'Código postal', admin: { width: '25%' } },
            { name: 'locality', type: 'text', label: 'Localidad', required: true, admin: { width: '25%' } }
          ]
        },
        {
          type: 'row',
          fields: [
            { name: 'region', type: 'text', label: 'Provincia', admin: { width: '34%' } },
            { name: 'latitude', type: 'number', label: 'Latitud', min: -90, max: 90, admin: { width: '33%', step: 0.000001 } },
            { name: 'longitude', type: 'number', label: 'Longitud', min: -180, max: 180, admin: { width: '33%', step: 0.000001 } }
          ]
        },
        {
          name: 'openingHours',
          type: 'text',
          label: 'Horario',
          admin: { description: 'Formato Schema.org separado por «;». Ej.: Mo-Fr 09:30-14:00; Mo-Th 16:30-19:30' }
        },
        {
          name: 'googleBusinessUrl',
          type: 'text',
          label: 'Enlace al Perfil de Empresa en Google',
          admin: { description: 'URL de Google Maps de la ficha (la que usan los clientes para dejar reseñas).' }
        }
      ]
    }
  ]
}
