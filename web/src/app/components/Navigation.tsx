// src/components/Navigation.tsx
'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { WASHLINK_URL } from '@/lib/links';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const serviceLinks = [
    { name: 'Equipment Sales',       href: '/equipment-sales',    description: 'Premium car wash equipment' },
    { name: 'Installation & Setup',  href: '/installation-setup', description: 'Professional installation services' },
    { name: 'Service & Maintenance', href: '/service-maintenance', description: 'Ongoing support and repairs' },
    { name: 'Chemical Sales',        href: '/chemical-sales',     description: 'High-quality car wash chemicals' },
    { name: 'Safety Data Sheets',    href: '/sds',                description: 'Product safety information' },
    { name: 'Consulting Services',   href: '/consulting',         description: 'Expert guidance and planning' },
    { name: 'Sota Shine One-Six-Nine', href: '/projects/worlds-longest-carwash', description: 'Completed flagship express tunnel' },
  ];

  // Close panel on route change (handles browser back/forward too)
  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  }, [pathname]);

  // Close on outside click; close at lg breakpoint on resize
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
        setIsServicesOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMenuOpen(false);
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock background scroll while mobile panel is open
  useEffect(() => {
    if (isMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      if (scrollY) window.scrollTo(0, parseInt(scrollY) * -1);
    }
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [isMenuOpen]);

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md" ref={menuRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 lg:h-17 items-center justify-between gap-2">

          {/* Logo */}
          <div className="flex shrink-0 items-center space-x-2 sm:space-x-2.5">
            <Image
              src="/logos/logoCWT.webp"
              alt="Carwash Technologies Logo"
              width={48}
              height={48}
              className="w-10 h-auto sm:w-11"
              priority
            />
            <Link href="/" className="text-sm sm:text-lg font-bold text-gray-900" onClick={closeAllMenus}>
              <span className="font-friz hidden sm:inline">Carwash Technologies</span>
              <span className="font-friz sm:hidden">CWT</span>
            </Link>
          </div>

          {/*
            Desktop nav starts at xl (1280px): below that the links, SDS, WashLink and
            call buttons cannot share one row.
          */}
          <nav aria-label="Main" className="hidden xl:flex items-center space-x-5">
            <Link href="/" className={`text-sm font-medium transition-colors pb-0.5 ${
              isActive('/') ? 'text-[#7a6a00] border-b-2 border-[#f0da11]' : 'text-gray-700 hover:text-[#7a6a00]'
            }`}>Home</Link>

            <Link href="/about" className={`text-sm font-medium transition-colors pb-0.5 ${
              isActive('/about') ? 'text-[#7a6a00] border-b-2 border-[#f0da11]' : 'text-gray-700 hover:text-[#7a6a00]'
            }`}>About</Link>

            <Link href="/who-we-serve" className={`text-sm font-medium whitespace-nowrap transition-colors pb-0.5 ${
              isActive('/who-we-serve') ? 'text-[#7a6a00] border-b-2 border-[#f0da11]' : 'text-gray-700 hover:text-[#7a6a00]'
            }`}>Applications</Link>

            {/* Services dropdown */}
            <div className="relative group">
              <button
                className={`text-sm font-medium whitespace-nowrap transition-colors flex items-center pb-0.5 cursor-pointer ${
                  serviceLinks.some(l => isActive(l.href))
                    ? 'text-[#7a6a00] border-b-2 border-[#f0da11]'
                    : 'text-gray-700 hover:text-[#7a6a00]'
                }`}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
                // A mouse click keeps the hover-opened menu open; keyboard activation toggles it.
                onClick={(e) => setIsServicesOpen(v => (e.detail === 0 ? !v : true))}
                aria-expanded={isServicesOpen}
              >
                What We Do
                <svg className={`w-4 h-4 ml-1 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 transition-all duration-200 ${
                  isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                }`}
                style={{ zIndex: 9999 }}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <div className="p-4 grid gap-2">
                  {serviceLinks.map(link => (
                    <Link key={link.name} href={link.href}
                      className="block p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors group"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      <div className="font-medium text-gray-900 group-hover:text-[#7a6a00] transition-colors">{link.name}</div>
                      <div className="text-sm text-gray-600 mt-0.5 group-hover:text-gray-700">{link.description}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/careers" className={`text-sm font-medium transition-colors pb-0.5 ${
              isActive('/careers') ? 'text-[#7a6a00] border-b-2 border-[#f0da11]' : 'text-gray-700 hover:text-[#7a6a00]'
            }`}>Careers</Link>

            <Link href="/contact" className={`text-sm font-medium transition-colors pb-0.5 ${
              isActive('/contact') ? 'text-[#7a6a00] border-b-2 border-[#f0da11]' : 'text-gray-700 hover:text-[#7a6a00]'
            }`}>Contact</Link>
          </nav>

          {/* CTA button + hamburger (hamburger visible below lg) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <Link
              href="/sds"
              onClick={closeAllMenus}
              className="rounded-md border-2 border-gray-900 px-2.5 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-900 hover:text-white whitespace-nowrap"
              aria-label="SDS, Safety Data Sheets"
              title="Safety Data Sheets"
            >
              SDS
            </Link>
            <a
              href={WASHLINK_URL}
              className="hidden md:inline-block rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 whitespace-nowrap"
            >
              WashLink Login
            </a>
            <a
              href="tel:612-408-9010"
              className="bg-[#f0da11] text-black px-3 py-2 sm:px-4 rounded-md font-semibold hover:bg-[#d0b211] transition-colors shadow-md hover:shadow-lg whitespace-nowrap text-sm"
            >
              <span className="hidden sm:inline">Call (612) 408-9010</span>
              <span className="sm:hidden">Call Now</span>
            </a>

            <button
              className="xl:hidden p-2 rounded-md hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => { setIsMenuOpen(v => !v); setIsServicesOpen(false); }}
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/*
        Mobile panel - anchored to start BELOW the header (top-14 / sm:top-16)
        so links are never hidden behind the fixed nav bar.
      */}
      {isMenuOpen && (
        <div className="xl:hidden fixed inset-0 z-40">
          {/* Dimmed overlay - also starts below header so the bar stays visible */}
          <div
            className="absolute top-14 sm:top-16 inset-x-0 bottom-0 bg-black/50"
            onClick={closeAllMenus}
          />

          {/* Slide panel */}
          <div className="absolute top-14 sm:top-16 right-0 bottom-0 w-72 sm:w-80 bg-white shadow-2xl overflow-y-auto">
            <nav aria-label="Mobile" className="flex flex-col py-2">
              <div className="grid grid-cols-2 gap-3 border-b border-gray-100 px-6 py-4">
                <Link href="/sds" onClick={closeAllMenus}
                  className="flex min-h-11 items-center justify-center rounded-md border-2 border-gray-900 px-2 text-center text-sm font-semibold text-gray-900">
                  Safety Data Sheets
                </Link>
                <a href={WASHLINK_URL}
                  className="flex min-h-11 items-center justify-center rounded-md bg-slate-900 px-2 text-center text-sm font-semibold text-white">
                  WashLink Login
                </a>
              </div>
              <Link href="/" onClick={closeAllMenus}
                className={`px-6 py-4 text-base font-medium border-b border-gray-100 transition-colors ${
                  isActive('/') ? 'text-[#7a6a00] bg-yellow-50' : 'text-gray-800 hover:text-[#7a6a00] hover:bg-gray-50'
                }`}>
                Home
              </Link>

              <Link href="/about" onClick={closeAllMenus}
                className={`px-6 py-4 text-base font-medium border-b border-gray-100 transition-colors ${
                  isActive('/about') ? 'text-[#7a6a00] bg-yellow-50' : 'text-gray-800 hover:text-[#7a6a00] hover:bg-gray-50'
                }`}>
                About
              </Link>

              <Link href="/who-we-serve" onClick={closeAllMenus}
                className={`px-6 py-4 text-base font-medium border-b border-gray-100 transition-colors ${
                  isActive('/who-we-serve') ? 'text-[#7a6a00] bg-yellow-50' : 'text-gray-800 hover:text-[#7a6a00] hover:bg-gray-50'
                }`}>
                Applications
              </Link>

              {/* What We Do accordion */}
              <div className="border-b border-gray-100">
                <button
                  onClick={() => setIsServicesOpen(v => !v)}
                  className={`w-full px-6 py-4 text-base font-medium text-left flex items-center justify-between transition-colors cursor-pointer ${
                    serviceLinks.some(l => isActive(l.href))
                      ? 'text-[#7a6a00] bg-yellow-50'
                      : 'text-gray-800 hover:text-[#7a6a00] hover:bg-gray-50'
                  }`}
                >
                  What We Do
                  <svg className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isServicesOpen && (
                  <div className="bg-slate-50 border-t border-gray-100">
                    {serviceLinks.map(link => (
                      <Link key={link.name} href={link.href} onClick={closeAllMenus}
                        className={`block px-8 py-3 text-sm font-medium border-b border-gray-100 last:border-b-0 transition-colors ${
                          isActive(link.href)
                            ? 'text-[#7a6a00]'
                            : 'text-gray-600 hover:text-[#7a6a00] hover:bg-white'
                        }`}>
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/careers" onClick={closeAllMenus}
                className={`px-6 py-4 text-base font-medium border-b border-gray-100 transition-colors ${
                  isActive('/careers') ? 'text-[#7a6a00] bg-yellow-50' : 'text-gray-800 hover:text-[#7a6a00] hover:bg-gray-50'
                }`}>
                Careers
              </Link>

              <Link href="/contact" onClick={closeAllMenus}
                className={`px-6 py-4 text-base font-medium border-b border-gray-100 transition-colors ${
                  isActive('/contact') ? 'text-[#7a6a00] bg-yellow-50' : 'text-gray-800 hover:text-[#7a6a00] hover:bg-gray-50'
                }`}>
                Contact
              </Link>

              {/* Phone CTA in panel */}
              <div className="px-6 py-5">
                <a
                  href="tel:612-408-9010"
                  onClick={closeAllMenus}
                  className="flex items-center justify-center gap-2 w-full bg-[#f0da11] text-black px-4 py-3.5 rounded-md font-bold hover:bg-[#d0b211] transition-colors text-base shadow-sm"
                >
                  Call (612) 408-9010
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
