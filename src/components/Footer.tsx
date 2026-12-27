import { SiteSettingsDoc } from '../lib/firestoreApi';
import { STUDIO_INFO } from '../utils/studioData';
import { buildWhatsAppUrl } from '../utils/studioLogic';

interface FooterProps {
  settings?: SiteSettingsDoc | null;
  onOpenPortal: () => void;
  onNavigateHome: (hash: string) => void;
}

export function Footer({ settings, onOpenPortal, onNavigateHome }: FooterProps) {
  const year = new Date().getFullYear();
  const brandName = settings?.brandName?.trim() || STUDIO_INFO.name;
  const tagline = settings?.tagline?.trim() || STUDIO_INFO.tagline;
  const slogan = settings?.slogan?.trim() || STUDIO_INFO.slogan;
  const email = settings?.email?.trim() || STUDIO_INFO.email;
  const instagramHandle = settings?.instagramHandle?.trim() || STUDIO_INFO.instagramHandle;
  const instagramUrl = `https://www.instagram.com/${instagramHandle.replace(/^@/, '')}/`;
  const facebookLabel = settings?.facebookLabel?.trim() || STUDIO_INFO.facebookLabel;
  const whatsappNumber = (settings?.whatsappNumber ?? '').replace(/\D/g, '');

  return (
    <footer className="border-t border-hairline bg-[#050507] py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <a
            href="#top"
            onClick={() => onNavigateHome('#top')}
            className="font-display text-xl font-bold tracking-tight text-ivory"
          >
            {brandName}
          </a>
          <p className="mt-2 text-xs font-medium tracking-[0.14em] text-gold">{tagline}</p>
          <p className="mt-2 text-sm text-muted">{slogan}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
        >
          <a href="#services" onClick={() => onNavigateHome('#services')} className="hover:text-ivory">
            Services
          </a>
          <a href="#portfolio" onClick={() => onNavigateHome('#portfolio')} className="hover:text-ivory">
            Portfolio
          </a>
          <a href="#academy" onClick={() => onNavigateHome('#academy')} className="hover:text-cyan">
            Academy
          </a>
          <a href="#resources" onClick={() => onNavigateHome('#resources')} className="hover:text-ivory">
            Resources
          </a>
          <a href="#verify" onClick={() => onNavigateHome('#verify')} className="hover:text-cyan">
            Verify Certificate
          </a>
          <a href="#faq" onClick={() => onNavigateHome('#faq')} className="hover:text-ivory">
            FAQ
          </a>
          <button
            type="button"
            onClick={onOpenPortal}
            className="text-gold transition-colors hover:text-gold-hover"
          >
            Portal
          </button>
          <a href={`mailto:${email}`} className="transition-colors hover:text-gold">
            {email}
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-coral"
          >
            {instagramHandle}
          </a>
          <a
            href={STUDIO_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ivory"
          >
            {facebookLabel}
          </a>
          {whatsappNumber && (
            <a
              href={buildWhatsAppUrl(undefined, whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold"
            >
              WhatsApp
            </a>
          )}
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-hairline px-5 pt-6 text-xs text-muted/80 md:flex md:items-center md:justify-between md:px-8">
        <p>© {year} {brandName}. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Creative Digital Solutions · Academy · Portal</p>
      </div>
    </footer>
  );
}
