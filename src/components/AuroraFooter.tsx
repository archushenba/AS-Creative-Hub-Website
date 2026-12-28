import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { SiteSettingsDoc } from '../lib/firestoreApi';
import { LEGAL_POLICY_LINKS } from '../utils/legalPoliciesData';
import { resolveSocialLinks } from '../utils/socialLinks';
import { STUDIO_INFO } from '../utils/studioData';
import { buildWhatsAppUrl } from '../utils/studioLogic';
import { SocialIconRow } from './SocialLinksBar';

interface AuroraFooterProps {
  settings?: SiteSettingsDoc | null;
  onNavigate: (href: string) => void;
}

export function AuroraFooter({ settings, onNavigate }: AuroraFooterProps) {
  const year = new Date().getFullYear();
  const brandName = settings?.brandName?.trim() || STUDIO_INFO.name;
  const tagline = settings?.tagline?.trim() || STUDIO_INFO.tagline;
  const slogan = settings?.slogan?.trim() || STUDIO_INFO.slogan;
  const email = settings?.email?.trim() || STUDIO_INFO.email;
  const rawWhatsapp = (settings?.whatsappNumber ?? '').replace(/\D/g, '') || STUDIO_INFO.whatsappNumber;
  const whatsappHref = buildWhatsAppUrl(undefined, rawWhatsapp);
  const instagramLink = resolveSocialLinks(settings).find((item) => item.id === 'instagram');

  const link = (href: string, label: string) => (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(href);
      }}
      className="transition-colors hover:text-cyan"
    >
      {label}
    </a>
  );

  return (
    <footer className="border-t border-emerald-line bg-[#020a09] py-14">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:items-start">
          {/* Brand */}
          <div className="lg:col-span-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="group inline-flex flex-col items-start gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
            >
              <img
                src={STUDIO_INFO.logoTransparent}
                alt={`${brandName} transparent logo`}
                className="h-24 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] drop-shadow-[0_0_18px_rgba(229,184,92,0.18)]"
              />
              <span className="font-display whitespace-nowrap text-xl font-bold tracking-tight text-pearl transition-colors group-hover:text-cyan">
                {brandName}
              </span>
            </a>
            <p className="mt-1.5 whitespace-nowrap text-xs font-semibold tracking-[0.16em] text-cyan">
              {tagline}
            </p>
            <p className="mt-2 text-sm text-mist">{slogan}</p>

            <div className="mt-5">
              <SocialIconRow variant="compact" settings={settings} />
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-pearl uppercase">Explore</p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-mist"
            >
              {link('/', 'Home')}
              {link('/about', 'About')}
              {link('/courses', 'Courses (15)')}
              {link('/services', 'Services (16)')}
              {link('/portfolio', 'Portfolio')}
              {link('/resources', 'Resources')}
              {link('/verify', 'Verify Certificate')}
              {link('/contact', 'Contact')}
            </nav>
          </div>

          {/* Legal & Policies */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-pearl uppercase">
              Legal &amp; Policies
            </p>
            <nav
              aria-label="Legal & Policies navigation"
              className="mt-4 flex flex-col gap-2.5 text-sm text-mist"
            >
              {LEGAL_POLICY_LINKS.map((item) => (
                <a
                  key={item.slug}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href);
                  }}
                  className="w-fit transition-colors hover:text-[#38bdf8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Direct Contact & External Portfolio */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] text-pearl uppercase">
              Direct Contact
            </p>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-mist">
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-cyan"
              >
                <Phone className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span className="tabular-nums">{STUDIO_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 transition-colors hover:text-cyan"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-glow" aria-hidden="true" />
                <span>WhatsApp Direct Chat</span>
              </a>

              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-pearl"
              >
                <Mail className="h-4 w-4 shrink-0 text-violet-soft" aria-hidden="true" />
                <span className="truncate">{email}</span>
              </a>

              {instagramLink && (
                <a
                  href={instagramLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#38bdf8]"
                >
                  <span className="font-medium text-[#38bdf8]">@</span>
                  <span>{instagramLink.handle.replace(/^@/, '')}</span>
                </a>
              )}

              <a
                href={STUDIO_INFO.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex w-fit items-center gap-1.5 font-medium text-cyan transition-colors hover:text-cyan-soft"
              >
                <span>External Portfolio Website</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-emerald-line pt-6 text-xs text-mist/75 md:flex md:items-center md:justify-between">
          <p>
            © {year} {brandName}. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">Digital Services · Professional Skill Development Academy</p>
        </div>
      </div>
    </footer>
  );
}
