"use client";

import Link from 'next/link';
import { useState, useEffect, useRef, useCallback, type CSSProperties } from 'react';
import { ChevronDown, Heart, Search, Plus, Minus } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import * as Dialog from '@radix-ui/react-dialog';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { generateProductSlug } from '@/lib/utils';
import { PrimaryBrandLogo } from '@/components/brand/PrimaryBrandLogo';

function MenuToggleIcon({ open }: { open: boolean }) {
  return <span className="navigation-menu-icon" data-open={open} aria-hidden="true"><span /><span /><span /></span>;
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuIconOpen, setMenuIconOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ left: 20, top: 22 });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [expandedLink, setExpandedLink] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const searchAreaRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);

  const pathname = usePathname();
  const { items } = useWishlist();

  const updateMenuPosition = useCallback(() => {
    const bounds = menuTriggerRef.current?.getBoundingClientRect();
    if (bounds) setMenuPosition({ left: bounds.left, top: bounds.top });
  }, []);

  function handleMenuOpenChange(open: boolean) {
    if (open) {
      updateMenuPosition();
    }
    setMobileMenuOpen(open);
  }

  useEffect(() => {
    if (!mobileMenuOpen) {
      setMenuIconOpen(false);
      return;
    }
    // Paint the matching three lines before morphing the dialog's control in place.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setMenuIconOpen(true));
    });
    window.addEventListener('resize', updateMenuPosition);
    window.visualViewport?.addEventListener('resize', updateMenuPosition);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateMenuPosition);
      window.visualViewport?.removeEventListener('resize', updateMenuPosition);
    };
  }, [mobileMenuOpen, updateMenuPosition]);

  // Automatically close mobile menu whenever route/pathname changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setIsSearchOpen(false);
    setSearchQuery("");
  }, [pathname]);

  useEffect(() => {
    if (!isSearchOpen || products.length > 0) return;
    // Download the catalogue only when search is opened.
    const controller = new AbortController();
    fetch('/api/products', { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        }
      })
      .catch(() => { });

    return () => controller.abort();
  }, [isSearchOpen, products.length]);

  useEffect(() => {
    if (!isSearchOpen) return;
    searchInputRef.current?.focus();
    const closeOutside = (event: PointerEvent) => {
      if (!searchAreaRef.current?.contains(event.target as Node)) setIsSearchOpen(false);
    };
    window.addEventListener('pointerdown', closeOutside);
    return () => window.removeEventListener('pointerdown', closeOutside);
  }, [isSearchOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1536px)');
    const closeOnDesktop = () => { if (desktop.matches) setMobileMenuOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  interface NavLinkItem {
    name: string;
    href: string;
    dropdown?: { name: string; href: string }[];
  }

  const leftLinks: NavLinkItem[] = [
    { name: 'Heritage', href: '/heritage' },
    {
      name: 'Wedding',
      href: '/wedding',
      dropdown: [
        { name: 'Designer Suits', href: '/wedding/designer-suits' },
        { name: 'Indo-Western', href: '/wedding/indo-western' },
        { name: 'Sherwani', href: '/wedding/sherwani' },
        { name: 'Pattu-Dhoti', href: '/wedding/pattu-dhoti' },
        { name: 'Jodhpuri Suits', href: '/wedding/jodhpuri-suits' },
      ]
    },
    {
      name: 'MFK Couture',
      href: '/couture',
      dropdown: [
        { name: 'Bridal Lehengas', href: '/couture' },
        { name: 'Bridal Appointment', href: '/contact?service=bridal-couture' },
      ]
    },
    {
      name: 'Formals',
      href: '/formals',
      dropdown: [
        { name: 'Formal Suits', href: '/formals/suits' },
        { name: 'Blazers', href: '/formals/blazers' },
        { name: 'Shirts', href: '/formals/shirts' },
      ]
    },
  ];

  const rightLinks: NavLinkItem[] = [
    {
      name: 'Custom Tailoring',
      href: '/custom-tailoring',
      dropdown: [
        { name: 'Fine Tailoring Atelier', href: '/custom-tailoring' },
        { name: 'Measurement Portal', href: '/measurements' },
      ]
    },
    { name: 'Journal', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const allLinks: NavLinkItem[] = [{ name: 'Home', href: '/' }, ...leftLinks, ...rightLinks];

  // Hide header entirely on admin pages
  if (pathname && pathname.startsWith('/admin')) return null;

  return (
    <Dialog.Root open={mobileMenuOpen} onOpenChange={handleMenuOpenChange}>
      <header className="site-header absolute inset-x-0 top-0 z-50" data-home={pathname === '/'}>
        <div className="header-shell w-full flex items-center justify-between relative">
          {/* Left Links */}
          <div className="flex-1 flex justify-start items-center">
            <Dialog.Trigger asChild><button
              ref={menuTriggerRef}
              className="header-menu-trigger navigation-menu-toggle 2xl:hidden" aria-label="Open menu"
            >
              <MenuToggleIcon open={false} />
            </button></Dialog.Trigger>
            <nav className="hidden 2xl:flex gap-5 items-center">
              {leftLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="flex items-center gap-1 text-xs tracking-[0.02em] font-medium text-white/90 hover:text-accent transition-colors duration-300 py-4 whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-ui)' }}
                  >
                    {link.name}
                    {link.dropdown && link.dropdown.length > 0 && <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />}
                  </Link>

                  {/* Dropdown purely CSS driven */}
                  {link.dropdown && link.dropdown.length > 0 && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-focus-within:opacity-100 group-hover:visible group-focus-within:visible translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto z-50">
                      <div className="w-56 bg-background/95 backdrop-blur-xl border border-accent/30 rounded-none p-2 shadow-2xl">
                        {link.dropdown.map(subItem => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 text-xs tracking-[0.02em] text-white/70 hover:text-accent hover:bg-white/5 transition-all w-full"
                            style={{ fontFamily: 'var(--font-ui)' }}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>

          {/* Center Logo Stack - Perfectly Centered */}
          <Link
            href="/"
            className="brand-logo-control header-brand absolute left-1/2 flex items-center justify-center flex-shrink-0 py-1 z-20"
            aria-label="MF.Khan International home"
          >
            <PrimaryBrandLogo interactive className="header-brand-art" />
          </Link>

          {/* Right Links */}
          <div className="flex-1 flex justify-end items-center">
            <nav className="hidden 2xl:flex gap-5 items-center">
              {rightLinks.map((link) => (
                <div key={link.name} className="relative group text-right">
                  <div className="flex items-center justify-end group">
                    <Link
                      href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                      className="flex items-center gap-1 text-xs tracking-[0.02em] font-medium text-white/90 hover:text-accent transition-colors duration-300 py-4 whitespace-nowrap"
                      style={{ fontFamily: 'var(--font-ui)' }}
                    >
                      {link.name}
                      {link.dropdown && link.dropdown.length > 0 && <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />}
                    </Link>
                  </div>

                  {/* Dropdown purely CSS driven */}
                  {link.dropdown && link.dropdown.length > 0 && (
                    <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-focus-within:opacity-100 group-hover:visible group-focus-within:visible translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto z-50">
                      <div className="w-56 bg-background/95 backdrop-blur-xl border border-accent/30 rounded-none p-2 shadow-2xl text-left">
                        {link.dropdown.map(subItem => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 text-xs tracking-[0.02em] text-white/70 hover:text-accent hover:bg-white/5 transition-all w-full"
                            style={{ fontFamily: 'var(--font-ui)' }}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <div className="flex items-center gap-6 ml-4 mt-[1px]">
                {/* Expandable Search Option - now pushes other items */}
                <div
                  ref={searchAreaRef}
                  className="flex items-center bg-transparent relative group/search"
                >
                  <div
                    className={cn(
                      "flex flex-col transition-all duration-500 ease-in-out border-b overflow-visible",
                      isSearchOpen ? "absolute top-full right-0 mt-3 w-72 border-accent bg-background p-4 opacity-100" : "hidden"
                    )}
                  >
                    <input
                      type="text"
                      aria-label="Search styles or product IDs"
                      tabIndex={isSearchOpen ? 0 : -1}
                      placeholder="STYLE / UNIQUE ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-none outline-none text-xs tracking-[0.02em] text-white w-full py-1 placeholder:text-white/60 font-medium whitespace-nowrap"
                      style={{ fontFamily: 'var(--font-ui)' }}
                      ref={searchInputRef}
                      onKeyDown={event => {
                        if (event.key === 'Escape') {
                          setIsSearchOpen(false);
                          searchButtonRef.current?.focus();
                        }
                      }}
                    />

                    {/* Search Results Dropdown */}
                    {isSearchOpen && searchQuery.length > 1 && (
                      <div className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border border-accent/30 mt-2 p-2 shadow-2xl z-[60] max-h-64 overflow-y-auto min-w-[200px]">
                        {/* Nav Links Results */}
                        {allLinks
                          .flatMap(l => [l, ...(l.dropdown || [])])
                          .filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase()))
                          .map((result, idx) => (
                            <Link
                              key={`link-${idx}`}
                              href={result.href}
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery("");
                              }}
                              className="block px-3 py-2 text-xs tracking-[0.02em] text-white hover:text-accent hover:bg-white/5 transition-all border-b border-white/5"
                              style={{ fontFamily: 'var(--font-ui)' }}
                            >
                              {result.name}
                              <span className="block text-[8px] opacity-40">Navigate to Page</span>
                            </Link>
                          ))}

                        {/* Product ID Results */}
                        {products
                          .filter(p =>
                            p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            `mfk-${p.id}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.name.toLowerCase().includes(searchQuery.toLowerCase())
                          )
                          .map((product, idx) => (
                            <Link
                              key={`prod-${idx}`}
                              href={`/collection/${generateProductSlug(product.name, product.id)}`}
                              onClick={() => {
                                setIsSearchOpen(false);
                                setSearchQuery("");
                              }}
                              className="block px-3 py-2 text-xs tracking-[0.02em] text-white hover:text-accent hover:bg-white/5 transition-all border-b border-white/5"
                              style={{ fontFamily: 'var(--font-ui)' }}
                            >
                              <span className="gold-text">MFK-{product.id}</span>
                              <span className="block text-[9px] opacity-80">{product.name}</span>
                            </Link>
                          ))}
                      </div>
                    )}
                  </div>
                  <button
                    ref={searchButtonRef}
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                    className="text-white hover:text-accent transition-colors duration-200 p-3"
                    title="Search" aria-label="Search" aria-expanded={isSearchOpen}
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>

                <Link href="/wishlist" className="relative group text-white hover:text-accent transition-colors" title="Wishlist">
                  <Heart className="w-4 h-4" />
                  {items.length > 0 && (
                    <span className="absolute -top-2 -right-3 bg-accent text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                      {items.length}
                    </span>
                  )}
                </Link>
              </div>
            </nav>

            {/* Mobile Toggle */}
            <div className="flex items-center gap-3 2xl:hidden">
              <Link href="/wishlist" aria-label={`Wishlist${items.length ? `, ${items.length} saved items` : ''}`} className="header-mobile-wishlist relative inline-flex min-h-11 min-w-11 items-center justify-center text-white hover:text-accent transition-colors">
                <Heart className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute top-0 right-0 bg-accent text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                    {items.length}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <Dialog.Portal>
        <Dialog.Overlay className="navigation-overlay fixed inset-0 z-[100] bg-black/80 backdrop-blur-md" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={event => { event.preventDefault(); menuCloseRef.current?.focus({ preventScroll: true }); }}
          style={{ '--navigation-toggle-left': `${menuPosition.left}px`, '--navigation-toggle-top': `${menuPosition.top}px` } as CSSProperties}
          className="navigation-drawer font-ui fixed inset-y-0 left-0 z-[110] w-[85%] max-w-sm"
        >
          <Dialog.Title className="sr-only">Navigation</Dialog.Title>
          <button ref={menuCloseRef} onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="navigation-menu-toggle navigation-menu-close">
            <MenuToggleIcon open={menuIconOpen} />
          </button>
          <div className="navigation-panel flex h-full min-h-0 flex-col border-r border-white/10 bg-background shadow-2xl">
          {/* Sidebar Header */}
          <div className="min-h-[148px] shrink-0 py-8 pl-[88px] pr-6 border-b border-white/5 bg-white/5 flex items-center justify-end">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} aria-label="MF.Khan International home" className="brand-logo-control flex min-w-0 flex-col items-end gap-1">
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">Welcome to</span>
              <PrimaryBrandLogo interactive className="drawer-brand-art" />
            </Link>
          </div>

          {/* Links Section */}
          <div className="min-h-0 flex-grow overflow-y-auto hide-scrollbar px-6 py-8">
            <div className="flex flex-col">
              {allLinks.map((link) => {
                const isExpanded = expandedLink === link.name;
                const hasDropdown = link.dropdown && link.dropdown.length > 0;

                return (
                  <div key={link.name} className="border-b border-white/5">
                    <div className="flex items-center justify-between py-5">
                      <Link
                        href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className="navigation-primary-link text-[#E8E0D0] hover:text-accent transition-colors"
                      >
                        {link.name}
                      </Link>
                      {hasDropdown && (
                        <button
                          onClick={() => setExpandedLink(isExpanded ? null : link.name)}
                          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${link.name}`}
                          aria-expanded={isExpanded}
                          aria-controls={`mobile-${link.name.replace(/\s+/g, '-').toLowerCase()}`}
                          className="min-h-11 min-w-11 -my-1.5 flex items-center justify-center text-white/40"
                        >
                          {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </button>
                      )}
                    </div>

                    {/* Collapsible Sub-menu */}
                    {hasDropdown && (
                      <div
                        id={`mobile-${link.name.replace(/\s+/g, '-').toLowerCase()}`}
                        hidden={!isExpanded}
                        className={cn(
                          "overflow-hidden transition-all duration-300",
                          isExpanded ? "max-h-[500px] pb-6 opacity-100" : "max-h-0 opacity-0"
                        )}
                      >
                        <div className="flex flex-col gap-5 pl-4 border-l border-accent/20">
                          {link.dropdown?.map(sub => (
                            <Link
                              key={sub.name}
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="navigation-sub-link text-white/60 hover:text-accent flex items-center gap-3"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-accent/30" />
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              <Link
                href="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="py-5 border-b border-white/5 flex items-center justify-between group"
              >
                <span className="navigation-primary-label text-[#E8E0D0] flex items-center gap-3">
                  <Heart className="w-4 h-4 text-accent" />
                  Wishlist
                </span>
                <span className="text-[10px] text-accent font-bold px-2 py-0.5 border border-accent/30 rounded-full">
                  {items.length}
                </span>
              </Link>
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="shrink-0 p-6 border-t border-white/10 bg-background">
            {/* Inquiry */}
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              </div>
              <div>
                <p className="text-[8px] uppercase tracking-[0.3em] text-white/30 mb-1">Inquiry</p>
                <a href="tel:+919182167662" className="text-sm text-white font-bold tracking-widest hover:text-accent transition-colors">+91 91821 67662</a>
              </div>
            </div>
          </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
