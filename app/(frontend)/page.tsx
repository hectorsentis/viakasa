import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'

import { getProperties, getServices, getSiteSettings } from '@/src/lib/content'
import { FaqSection } from '@/src/ui/FaqSection'
import { TenerifeHook } from '@/src/ui/TenerifeHook'
import { HomeClosing, HomeIntents, IntentButtons } from '@/src/ui/HomeIntents'
import { PropertyCard } from '@/src/ui/PropertyCard'
import { ServiceCard } from '@/src/ui/ServiceCard'
import { TrustStrip } from '@/src/ui/TrustStrip'
import { breadcrumbJsonLd, jsonLdScript } from '@/src/lib/seo'

export default async function HomePage() {
  const [settings, services, properties] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getProperties({ featuredOnly: true })
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          breadcrumbJsonLd([{ name: 'Inicio', path: '/' }])
        )}
      />
      <section className="hero">
        <Image
          className="hero-image"
          src="/assets/hero-home.webp"
          alt=""
          width={1800}
          height={1100}
          priority
        />
        <div className="container hero-content">
          <span className="eyebrow">Madrid · Tenerife</span>
          <h1>{settings.heroTitle}</h1>
          <p>{settings.heroText}</p>
          <IntentButtons />
          <Link className="hero-link" href="/propiedades">{settings.primaryCta}</Link>
        </div>
      </section>

      <TrustStrip />

      <HomeIntents />

      <TenerifeHook phone={settings.phone} />

      <section className="section">
        <div className="container">
          <span className="eyebrow">Nuestros servicios</span>
          <h2 className="section-title">Acompañamiento integral, de principio a fin</h2>
          <p className="section-intro">Un único interlocutor de confianza para cada decisión sobre tu vivienda.</p>
          <div className="grid-4">
            {services.map((service: any) => <ServiceCard key={service.id || service.title} service={service} />)}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <span className="eyebrow">Propiedades destacadas</span>
          <h2 className="section-title">Una selección que merece tu atención</h2>
          <div className="grid-3">
            {properties.map((property) => <PropertyCard key={property.id} property={property} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <Image
            className="about-image"
            src="/assets/about-interior.webp"
            alt="Interior contemporáneo y luminoso de una vivienda española"
            width={900}
            height={620}
          />
          <div>
            <span className="eyebrow">Quiénes somos</span>
            <h2 className="section-title">Confianza, cercanía y rigor en cada operación</h2>
            <p className="section-intro">
              En Viakasa entendemos que comprar o vender una vivienda es una de las decisiones más importantes de tu vida.
              Te acompañamos con transparencia, criterio y conocimiento real del mercado.
            </p>
            <ul className="footer-list" style={{ marginTop: 26, color: 'var(--ink)' }}>
              {['Asesoramiento personalizado, sin prisas', 'Equipo legal y financiero propio', 'Conocimiento profundo de Madrid y Canarias'].map((item) => (
                <li key={item}><Check size={17} color="var(--gold-600)" /> {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection />

      <HomeClosing />
    </>
  )
}
