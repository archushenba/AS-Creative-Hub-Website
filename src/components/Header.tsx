import { Menu, User, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { STUDIO_INFO } from '../utils/studioData';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Work' },
  { href: '#academy', label: 'Academy' },
  { href: '#resources', label: 'Resources' },
  { href: '#contact', label: 'Contact' },
];

interface HeaderProps {
  activeView: 'home' | 'portal';
  onOpenPortal: () => void;
  onNavigateHome: (hash?: string) => void;
}

export function Header({ activeView, onOpenPortal, onNavigateHome }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, profile, isAdmin } = useAuth();

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (activeView === 'portal') {
      onNavigateHome(href);
    }
  };

  const portalLabel = user
    ? isAdmin
      ? 'Admin'
      : (profile?.displayName?.split(' ')[0] || 'Portal').slice(0, 12)
    : 'Portal';

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-[#070709]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a
          href="#top"
          onClick={() => handleLinkClick('#top')}
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-ivory transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          {STUDIO_INFO.name}
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-muted transition-colors duration-200 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenPortal();
            }}
            data-testid="header-portal-btn"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-gold px-4 py-2 text-sm font-semibold text-[#070709] transition-colors duration-200 hover:bg-gold-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:inline-flex"
          >
            {user && <User className="h-4 w-4" aria-hidden="true" />}
            {portalLabel}
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ivory transition-colors hover:border-gold/50 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-[#0c0c10] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="flex min-h-[44px] items-center border-b border-hairline/60 text-base font-medium text-ivory transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPortal();
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-[#070709] transition-colors hover:bg-gold-hover"
            >
              {user && <User className="h-4 w-4" aria-hidden="true" />}
              {portalLabel}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
