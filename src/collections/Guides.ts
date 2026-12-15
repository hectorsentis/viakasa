import type { CollectionConfig } from 'payload'

import { isOwnerOrEditor, publishedOrEditor } from '../access'
import { revalidateGuides } from '../lib/revalidate'
import { slugify } from '../utils/slugify'

/** Guías y artículos del blog: contenido informativo para posicionar búsquedas. */
export const Guides: CollectionConfig = {
  slug: 'guides',
  labels: {
    singular: 'Guía',
    plural: 'Guías'
  },
  access: {
    create: isOwnerOrEditor,
    delete: isOwnerOrEditor,
    read: publishedOrEditor,
    update: isOwnerOrEditor
  },
  admin: {
    defaultColumns: ['title', 'status', 'publishedAt'],
    useAsTitle: 'title',
    description: 'La versión inglesa sólo se publica si tiene título y contenido en inglés.'
  },
  defaultSort: '-publishedAt',
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && data.title) data.slug = slugify(data.title)
        if (data && typeof data.slug === 'string') data.slug = slugify(data.slug)
        return data
      }
    ],
    beforeChange: [
      ({ data, originalDoc }) => {
        const merged = { ...originalDoc, ...data }
        if (merged.status === 'published' && !merged.publishedAt) data.publishedAt = new Date().toISOString()
        return data
      }
    ],
    afterChange: [
      ({ doc, previousDoc }) => {
        revalidateGuides([doc?.slug, previousDoc?.slug])
        return doc
      }
    ],
    afterDelete: [
      ({ doc }) => {
        revalidateGuides([doc?.slug])
        return doc
      }
    ]
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      label: 'Estado',
      defaultValue: 'draft',
      required: true,
      options: [
        { label: 'Borrador', value: 'draft' },
        { label: 'Publicado', value: 'published' }
      ],
      admin: { position: 'sidebar' }
    },
    { name: 'publishedAt', type: 'date', label: 'Fecha de publicación', admin: { position: 'sidebar' } },
    { name: 'slug', type: 'text', label: 'Slug', required: true, unique: true, index: true, admin: { position: 'sidebar' } },
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', label: 'Título', required: true, admin: { width: '50%' } },
        { name: 'titleEn', type: 'text', label: 'Title (English)', admin: { width: '50%' } }
      ]
    },
    {
      type: 'row',
      fields: [
        { name: 'excerpt', type: 'textarea', label: 'Resumen', required: true, admin: { width: '50%' } },
        { name: 'excerptEn', type: 'textarea', label: 'Summary (English)', admin: { width: '50%' } }
      ]
    },
    { name: 'coverImage', type: 'upload', label: 'Imagen de portada', relationTo: 'media' },
    { name: 'content', type: 'richText', label: 'Contenido', required: true },
    { name: 'contentEn', type: 'richText', label: 'Content (English)' },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', label: 'Título SEO', admin: { width: '50%' } },
            { name: 'titleEn', type: 'text', label: 'SEO title (English)', admin: { width: '50%' } }
          ]
        },
        {
          type: 'row',
          fields: [
            { name: 'description', type: 'textarea', label: 'Descripción SEO', admin: { width: '50%' } },
            { name: 'descriptionEn', type: 'textarea', label: 'SEO description (English)', admin: { width: '50%' } }
          ]
        },
        { name: 'noIndex', type: 'checkbox', label: 'No indexar en buscadores' }
      ]
    }
  ]
}
