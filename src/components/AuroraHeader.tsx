import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ABOUT_DROPDOWN_ITEMS } from '../utils/aboutNav';
import { ACADEMY_COURSES } from '../utils/academyData';
import { AppRoute, buildCoursePath, buildServicePath } from '../utils/router';
import { SERVICES, STUDIO_INFO } from '../utils/studioData';

interface AuroraHeaderProps {
  route: AppRoute;
  onNavigate: (href: string) => void;
}

export function AuroraHeader({ route, onNavigate }: AuroraHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pinnedDropdown, setPinnedDropdown] = useState<'about' | 'courses' | 'services' | 'resources' | null>(null);
  const [hoverDropdown, setHoverDropdown] = useState<'about' | 'courses' | 'services' | 'resources' | null>(null);
  const [mobileExpand, setMobileExpand] = useState<'about' | 'courses' | 'services' | 'resources' | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const openDropdown = pinnedDropdown ?? hoverDropdown;

  const setOpenDropdown = (menu: 'about' | 'courses' | 'services' | 'resources' | null) => {
    setPinnedDropdown(menu);
    setHoverDropdown(menu);
  };

  const toggleDropdown = (menu: 'about' | 'courses' | 'services' | 'resources') => {
    if (pinnedDropdown === menu) {
      setPinnedDropdown(null);
      setHoverDropdown(null);
    } else {
      setPinnedDropdown(menu);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const go = (href: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileExpand(null);
    onNavigate(href);
  };

  const isActive = (section: string) => {
    if (section === 'home') return route.page === 'home';
    if (section === 'about')
      return (
        route.page === 'about' ||
        route.page === 'inspirations' ||
        route.page === 'leadership' ||
        route.page === 'achievements'
      );
    if (section === 'courses') return route.page === 'courses' || route.page === 'course-detail';
    if (section === 'services') return route.page === 'services' || route.page === 'service-detail';
    if (section === 'portfolio') return route.page === 'portfolio';
    if (section === 'resources')
      return (
        route.page === 'resources' ||
        route.page === 'resources-premium' ||
        route.page === 'resources-student' ||
        route.page === 'resource-detail' ||
        route.page === 'resources-admin'
      );
    if (section === 'contact') return route.page === 'contact';
    return false;
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan ${
      active
        ? 'text-cyan border-b border-cyan'
        : 'text-mist hover:text-pearl border-b border-transparent'
    }`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-emerald-line bg-[#030d0c]/88 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 md:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden">
            <img
              src={STUDIO_INFO.logoTransparent}
              alt="AS Creative Hub monogram"
              className="pointer-events-none absolute left-[-39%] top-[-2.3%] h-[138.2%] w-[174.1%] max-w-none drop-shadow-[0_0_8px_rgba(229,184,92,0.3)]"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-pearl transition-colors hover:text-cyan">
            {STUDIO_INFO.name}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
            className={navLinkClass(isActive('home'))}
          >
            Home
          </a>

          <div
            className="relative"
            onMouseEnter={() => setHoverDropdown('about')}
            onMouseLeave={() => setHoverDropdown((p) => (p === 'about' ? null : p))}
          >
            <div className="flex items-center gap-0.5">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  go('/about');
                }}
                className={navLinkClass(isActive('about'))}
              >
                About
              </a>
              <button
                type="button"
                aria-label="Toggle about menu"
                aria-expanded={openDropdown === 'about'}
                onClick={() => toggleDropdown('about')}
                className="p-1 text-mist transition-colors hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === 'about' ? 'rotate-180 text-cyan' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openDropdown === 'about' && (
              <div className="absolute left-0 top-full w-[280px] pt-3">
                <div
                  role="menu"
                  aria-label="About sections"
                  className="max-h-[calc(100vh-96px)] overflow-y-auto rounded-2xl border border-[#38bdf8]/25 bg-[#071122]/96 p-2 shadow-2xl backdrop-blur-xl"
                >
                  {ABOUT_DROPDOWN_ITEMS.map((item) => {
                    const isSeparatePage = item.kind === 'route';
                    const isCurrentPage = isSeparatePage && route.page === item.routePage;
                    return (
                      <a
                        key={item.id}
                        role="menuitem"
                        href={item.href}
                        aria-current={isCurrentPage ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          go(item.href);
                        }}
                        className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#38bdf8] ${
                          isCurrentPage
                            ? 'bg-[#38bdf8]/15 text-white'
                            : isSeparatePage
                              ? 'text-[#7dd3fc] hover:bg-white/6 hover:text-white'
                              : 'text-[#e2e8f0] hover:bg-white/6 hover:text-[#7dd3fc]'
                        }`}
                      >
                        <span className="truncate">{item.label}</span>
                        {isSeparatePage && (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setHoverDropdown('courses')}
            onMouseLeave={() => setHoverDropdown((p) => (p === 'courses' ? null : p))}
          >
            <div className="flex items-center gap-0.5">
              <a
                href="/courses"
                onClick={(e) => {
                  e.preventDefault();
                  go('/courses');
                }}
                className={navLinkClass(isActive('courses'))}
              >
                Courses
              </a>
              <button
                type="button"
                aria-label="Toggle courses menu"
                aria-expanded={openDropdown === 'courses'}
                onClick={() => toggleDropdown('courses')}
                className="p-1 text-mist transition-colors hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === 'courses' ? 'rotate-180 text-cyan' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openDropdown === 'courses' && (
              <div className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-3">
                <div className="aurora-glass rounded-2xl p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-emerald-line pb-2.5">
                    <p className="text-xs font-semibold text-cyan">
                      Academy Catalogue · 15 Official Courses
                    </p>
                    <a
                      href="/courses"
                      onClick={(e) => {
                        e.preventDefault();
                        go('/courses');
                      }}
                      className="text-xs font-medium text-pearl hover:text-cyan"
                    >
                      View all courses →
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {ACADEMY_COURSES.map((c) => (
                      <a
                        key={c.id}
                        href={buildCoursePath(c.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          go(buildCoursePath(c.id));
                        }}
                        className="truncate rounded-md px-2 py-1.5 text-xs text-mist transition-colors hover:bg-white/5 hover:text-pearl"
                      >
                        <span className="tabular-nums text-cyan">{c.number}.</span> {c.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => setHoverDropdown('services')}
            onMouseLeave={() => setHoverDropdown((p) => (p === 'services' ? null : p))}
          >
            <div className="flex items-center gap-0.5">
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  go('/services');
                }}
                className={navLinkClass(isActive('services'))}
              >
                Services
              </a>
              <button
                type="button"
                aria-label="Toggle services menu"
                aria-expanded={openDropdown === 'services'}
                onClick={() => toggleDropdown('services')}
                className="p-1 text-mist transition-colors hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === 'services' ? 'rotate-180 text-cyan' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openDropdown === 'services' && (
              <div className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-3">
                <div className="aurora-glass rounded-2xl p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-emerald-line pb-2.5">
                    <p className="text-xs font-semibold text-violet-soft">
                      Studio Capabilities · 16 Official Services
                    </p>
                    <a
                      href="/services"
                      onClick={(e) => {
                        e.preventDefault();
                        go('/services');
                      }}
                      className="text-xs font-medium text-pearl hover:text-cyan"
                    >
                      View all services →
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {SERVICES.map((s) => (
                      <a
                        key={s.id}
                        href={buildServicePath(s.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          go(buildServicePath(s.id));
                        }}
                        className="truncate rounded-md px-2 py-1.5 text-xs text-mist transition-colors hover:bg-white/5 hover:text-pearl"
                      >
                        <span className="tabular-nums text-violet-soft">{s.number}.</span> {s.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              go('/portfolio');
            }}
            className={navLinkClass(isActive('portfolio'))}
          >
            Portfolio
          </a>

          <div
            className="relative"
            onMouseEnter={() => setHoverDropdown('resources')}
            onMouseLeave={() => setHoverDropdown((p) => (p === 'resources' ? null : p))}
          >
            <div className="flex items-center gap-0.5">
              <a
                href="/resources"
                onClick={(e) => {
                  e.preventDefault();
                  go('/resources');
                }}
                className={navLinkClass(isActive('resources'))}
              >
                Resources
              </a>
              <button
                type="button"
                aria-label="Toggle resources menu"
                aria-expanded={openDropdown === 'resources'}
                onClick={() => toggleDropdown('resources')}
                className="p-1 text-mist transition-colors hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === 'resources' ? 'rotate-180 text-cyan' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openDropdown === 'resources' && (
              <div className="absolute right-0 top-full w-[280px] pt-3">
                <div className="rounded-2xl border border-[#3b82f6]/30 bg-[#081226]/95 p-3 shadow-2xl backdrop-blur-xl">
                  <a
                    href="/resources"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/resources');
                    }}
                    className="block rounded-xl px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#102347]"
                  >
                    All Resources Hub
                    <span className="mt-0.5 block font-normal text-[#94a3b8]">
                      Overview of Premium &amp; Student libraries
                    </span>
                  </a>
                  <a
                    href="/resources/premium"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/resources/premium');
                    }}
                    className="mt-1 block rounded-xl px-3 py-2.5 text-xs font-semibold text-[#7dd3fc] transition-colors hover:bg-[#102347]"
                  >
                    Premium Resources (12 Categories)
                    <span className="mt-0.5 block font-normal text-[#94a3b8]">
                      E-books, templates, prompts &amp; kits
                    </span>
                  </a>
                  <a
                    href="/resources/student"
                    onClick={(e) => {
                      e.preventDefault();
                      go('/resources/student');
                    }}
                    className="mt-1 block rounded-xl px-3 py-2.5 text-xs font-semibold text-[#e2e8f0] transition-colors hover:bg-[#102347]"
                  >
                    Student Resources (12 Categories)
                    <span className="mt-0.5 block font-normal text-[#94a3b8]">
                      Course notes, videos &amp; assignments
                    </span>
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              go('/contact');
            }}
            className={`inline-flex min-h-[38px] items-center justify-center whitespace-nowrap shrink-0 rounded-xl px-4 py-1.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan ${
              isActive('contact')
                ? 'bg-cyan text-[#030d0c] shadow-[0_0_20px_rgba(34,211,238,0.32)]'
                : 'border border-cyan/55 bg-cyan/10 text-cyan hover:bg-cyan hover:text-[#030d0c] hover:shadow-[0_0_20px_rgba(34,211,238,0.28)]'
            }`}
          >
            Contact
          </a>
        </nav>

        <div className="flex shrink-0 items-center lg:hidden">
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-line text-pearl transition-colors hover:border-cyan hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="max-h-[82vh] overflow-y-auto border-t border-emerald-line bg-[#04110f] px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col">
            <a href="/" onClick={(e) => { e.preventDefault(); go('/'); }} className="flex min-h-[44px] items-center border-b border-emerald-line/60 text-base font-medium text-pearl hover:text-cyan">
              Home
            </a>
            <div className="border-b border-emerald-line/60">
              <div className="flex min-h-[44px] items-center justify-between">
                <a href="/about" onClick={(e) => { e.preventDefault(); go('/about'); }} className="flex-1 text-base font-medium text-pearl hover:text-cyan">
                  About
                </a>
                <button
                  type="button"
                  aria-label="Expand about menu"
                  aria-expanded={mobileExpand === 'about'}
                  onClick={() => setMobileExpand((p) => (p === 'about' ? null : 'about'))}
                  className="p-2 text-mist hover:text-cyan"
                >
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileExpand === 'about' ? 'rotate-180 text-cyan' : ''}`} />
                </button>
              </div>
              {mobileExpand === 'about' && (
                <div className="mb-3 flex flex-col gap-0.5 pl-3">
                  {ABOUT_DROPDOWN_ITEMS.map((item) => {
                    const isSeparatePage = item.kind === 'route';
                    const isCurrentPage = isSeparatePage && route.page === item.routePage;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        aria-current={isCurrentPage ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          go(item.href);
                        }}
                        className={`flex min-h-[40px] items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                          isCurrentPage
                            ? 'bg-[#38bdf8]/15 font-medium text-white'
                            : isSeparatePage
                              ? 'text-[#7dd3fc] hover:text-white'
                              : 'text-mist hover:text-cyan'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isSeparatePage && (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                        )}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-b border-emerald-line/60">
              <div className="flex min-h-[44px] items-center justify-between">
                <a href="/courses" onClick={(e) => { e.preventDefault(); go('/courses'); }} className="flex-1 text-base font-medium text-pearl hover:text-cyan">
                  Courses (15)
                </a>
                <button
                  type="button"
                  aria-label="Expand courses list"
                  aria-expanded={mobileExpand === 'courses'}
                  onClick={() => setMobileExpand((p) => (p === 'courses' ? null : 'courses'))}
                  className="p-2 text-mist hover:text-cyan"
                >
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileExpand === 'courses' ? 'rotate-180 text-cyan' : ''}`} />
                </button>
              </div>
              {mobileExpand === 'courses' && (
                <div className="mb-3 grid grid-cols-1 gap-1 pl-3">
                  {ACADEMY_COURSES.map((c) => (
                    <a
                      key={c.id}
                      href={buildCoursePath(c.id)}
                      onClick={(e) => { e.preventDefault(); go(buildCoursePath(c.id)); }}
                      className="py-1.5 text-sm text-mist hover:text-cyan"
                    >
                      {c.number}. {c.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="border-b border-emerald-line/60">
              <div className="flex min-h-[44px] items-center justify-between">
                <a href="/services" onClick={(e) => { e.preventDefault(); go('/services'); }} className="flex-1 text-base font-medium text-pearl hover:text-cyan">
                  Services (16)
                </a>
                <button
                  type="button"
                  aria-label="Expand services list"
                  aria-expanded={mobileExpand === 'services'}
                  onClick={() => setMobileExpand((p) => (p === 'services' ? null : 'services'))}
                  className="p-2 text-mist hover:text-cyan"
                >
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileExpand === 'services' ? 'rotate-180 text-cyan' : ''}`} />
                </button>
              </div>
              {mobileExpand === 'services' && (
                <div className="mb-3 grid grid-cols-1 gap-1 pl-3">
                  {SERVICES.map((s) => (
                    <a
                      key={s.id}
                      href={buildServicePath(s.id)}
                      onClick={(e) => { e.preventDefault(); go(buildServicePath(s.id)); }}
                      className="py-1.5 text-sm text-mist hover:text-violet-soft"
                    >
                      {s.number}. {s.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="/portfolio" onClick={(e) => { e.preventDefault(); go('/portfolio'); }} className="flex min-h-[44px] items-center border-b border-emerald-line/60 text-base font-medium text-pearl hover:text-cyan">
              Portfolio
            </a>
            <div className="border-b border-emerald-line/60">
              <div className="flex min-h-[44px] items-center justify-between">
                <a href="/resources" onClick={(e) => { e.preventDefault(); go('/resources'); }} className="flex-1 text-base font-medium text-pearl hover:text-cyan">
                  Resources
                </a>
                <button
                  type="button"
                  aria-label="Expand resources menu"
                  aria-expanded={mobileExpand === 'resources'}
                  onClick={() => setMobileExpand((p) => (p === 'resources' ? null : 'resources'))}
                  className="p-2 text-mist hover:text-cyan"
                >
                  <ChevronDown className={`h-4 w-4 transition-transform ${mobileExpand === 'resources' ? 'rotate-180 text-cyan' : ''}`} />
                </button>
              </div>
              {mobileExpand === 'resources' && (
                <div className="mb-3 flex flex-col gap-1 pl-3">
                  <a href="/resources/premium" onClick={(e) => { e.preventDefault(); go('/resources/premium'); }} className="py-1.5 text-sm text-[#7dd3fc] hover:text-white">
                    Premium Resources
                  </a>
                  <a href="/resources/student" onClick={(e) => { e.preventDefault(); go('/resources/student'); }} className="py-1.5 text-sm text-mist hover:text-white">
                    Student Resources
                  </a>
                </div>
              )}
            </div>
            <a href="/contact" onClick={(e) => { e.preventDefault(); go('/contact'); }} className="flex min-h-[44px] items-center text-base font-medium text-cyan hover:text-pearl">
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
