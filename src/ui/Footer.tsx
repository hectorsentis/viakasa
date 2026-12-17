import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'

import type { PublicSettings } from '@/src/lib/content'
import { faqAnchor } from '@/src/data/faq'
import { phoneHref } from '@/src/lib/format'
import { copy, route, type Locale } from '@/src/i18n'
import { CookiePreferencesLink } from '@/src/ui/Analytics'

export function Footer({ settings, locale = 'es' }: { settings: PublicSettings; locale?: Locale }) {
  const t = copy[locale]
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Image className="footer-logo" src="/brand/viakasa-logo.png" alt="Viakasa" width={240} height={83} />
          <p>{settings.footerText}</p>
        </div>
        <div>
          <h3 className="footer-title">{t.footer.company}</h3>
          <ul className="footer-list">
            <li><Link href={route(locale, 'about')}>{t.nav.about}</Link></li>
            <li><Link href={route(locale, 'services')}>{t.nav.services}</Link></li>
            <li><Link href={route(locale, 'properties')}>{t.nav.properties}</Link></li>
            <li><Link href={route(locale, 'search')}>{t.nav.search}</Link></li>
            <li><Link href={route(locale, 'international')}>{t.footer.international}</Link></li>
            <li><Link href={route(locale, 'guides')}>{t.nav.guides}</Link></li>
            <li><Link href={`${route(locale, 'home')}#${faqAnchor[locale]}`}>{t.footer.faq}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="footer-title">{t.footer.legal}</h3>
          <ul className="footer-list">
            <li><Link href={route(locale, 'legal')}>{t.footer.legalNotice}</Link></li>
            <li><Link href={route(locale, 'privacy')}>{t.footer.privacy}</Link></li>
            <li><Link href={route(locale, 'cookies')}>{t.footer.cookies}</Link></li>
            <CookiePreferencesLink label={t.footer.cookiePreferences} />
          </ul>
        </div>
        <div>
          <h3 className="footer-title">{t.footer.contact}</h3>
          <ul className="footer-list">
            <li><Phone size={15} color="var(--gold-400)" /> <a href={phoneHref(settings.phone)}>{settings.phone}</a></li>
            <li><Mail size={15} color="var(--gold-400)" /> {settings.email}</li>
            <li><MapPin size={15} color="var(--gold-400)" /> {settings.offices}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">© {new Date().getFullYear()} Viakasa. {t.footer.rights}</div>
      </div>
    </footer>
  )
}
