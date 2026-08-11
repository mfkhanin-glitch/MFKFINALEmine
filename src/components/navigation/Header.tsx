"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Heart, Search, Plus, Minus, ArrowRight } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { generateProductSlug } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [expandedLink, setExpandedLink] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const autoCloseTimer = useRef<NodeJS.Timeout | null>(null);

  const pathname = usePathname();
  const { items } = useWishlist();

  // Automatically close mobile menu whenever route/pathname changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Directional scroll effect: Vanish on scroll-down, reveal on scroll-up (disabled on homepage)
  useEffect(() => {
    const isHomePage = pathname === '/';
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (isHomePage || currentScrollY < 60) {
        setIsHeaderVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling DOWN -> vanish on non-homepage routes
        setIsHeaderVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling UP -> reveal
        setIsHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);
      setIsScrolled(currentScrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, pathname]);

  // Reset auto-close timer
  const resetAutoClose = () => {
    if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
    if (isSearchOpen && searchQuery === "") {
      autoCloseTimer.current = setTimeout(() => {
        setIsSearchOpen(false);
      }, 1500);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);

    const handleLoadingComplete = () => {
      // Nav bar comes in immediately after the minimal loader fades
      setTimeout(() => setIsVisible(true), 200);
    };

    window.addEventListener('loadingComplete', handleLoadingComplete);

    // Initial check if already loaded
    if (sessionStorage.getItem("mfk_loaded_v4")) {
      setIsVisible(true);
    }

    // Fetch products for ID searching
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => { });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('loadingComplete', handleLoadingComplete);
      if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current);
    };
  }, []);

  useEffect(() => {
    resetAutoClose();
  }, [isSearchOpen, searchQuery]);

  const leftLinks = [
    { name: 'Home', href: '/' },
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
      name: 'Formals',
      href: '/formals',
      dropdown: [
        { name: 'Business Suits', href: '/formals/business-suits' },
        { name: 'Blazers', href: '/formals/blazers' },
        { name: 'Shirts', href: '/formals/shirts' },
      ]
    },
  ];

  const rightLinks = [
    {
      name: 'Custom Tailoring',
      href: '/custom-tailoring',
      dropdown: [
        { name: 'Fabric Collections', href: '/custom-tailoring/fabric-collections' },
        { name: 'Guide / Process', href: '/custom-tailoring#process' },
      ]
    },
    { name: 'Contact', href: '/contact' },
  ];

  const allLinks = [...leftLinks, ...rightLinks];

  // Hide header entirely on admin pages
  if (pathname && pathname.startsWith('/admin')) return null;

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 pointer-events-none pt-6 px-6 md:px-12 transition-all duration-500 ease-out transform",
          (isHeaderVisible && isVisible) || pathname === '/' || mobileMenuOpen || isSearchOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        )}
      >
        <div
          className={cn(
            'mx-auto w-full transition-all duration-700 pointer-events-auto flex items-center justify-between',
            isScrolled
              ? 'max-w-6xl bg-black/90 backdrop-blur-3xl border border-white/10 py-2 px-8 shadow-2xl translate-y-[-0.25rem] rounded-full'
              : 'max-w-7xl bg-transparent border-transparent py-4 px-4'
          )}
        >
          {/* Left Links */}
          <div className="flex-1 flex justify-start items-center">
            <nav className="hidden md:flex gap-4 md:gap-8 items-center">
              {leftLinks.map((link) => (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 text-xs uppercase tracking-[0.2em] font-medium text-white/90 hover:text-accent transition-colors duration-300 py-4 whitespace-nowrap"
                    style={{ fontFamily: '"Times New Roman", serif' }}
                  >
                    {link.name}
                    {link.dropdown && link.dropdown.length > 0 && <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />}
                  </Link>

                  {/* Dropdown purely CSS driven */}
                  {link.dropdown && link.dropdown.length > 0 && (
                    <div className="absolute top-full left-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-50">
                      <div className="w-56 bg-black/95 backdrop-blur-xl border border-white/10 rounded-none p-2 shadow-2xl">
                        {link.dropdown.map(subItem => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 text-xs uppercase tracking-[0.1em] text-white/70 hover:text-accent hover:bg-white/5 transition-all w-full"
                            style={{ fontFamily: '"Times New Roman", serif' }}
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

          {/* Center Logo Stack */}
          {(() => {
            const isCollectionPage = 
              pathname.includes('/collection') || 
              pathname.includes('/collections') || 
              pathname.includes('/wedding') || 
              pathname.includes('/formals') || 
              pathname.includes('/groom') || 
              pathname.includes('/custom-tailoring');

            return (
              <Link href="/" className={cn(
                "absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 flex flex-col items-center flex-shrink-0 group md:mx-12 transition-all duration-700",
                !isScrolled && "mt-6 md:mt-0"
              )}>
                <div
                  className={cn(
                    "relative transition-all duration-700 group-hover:scale-105 rounded-full overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center bg-black",
                    isScrolled ? "h-[95px] w-[95px] md:h-[80px] md:w-[80px]" : "h-[135px] w-[135px] md:h-[120px] md:w-[120px]"
                  )}
                >
                  <video
                    ref={(el) => {
                      if (el) {
                        if (isCollectionPage) {
                          el.pause();
                          el.currentTime = 0;
                        } else {
                          el.play().catch(() => {});
                        }
                      }
                    }}
                    src="/images/logoloop.mp4"
                    autoPlay={!isCollectionPage}
                    muted
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover scale-125 bg-black"
                    onTimeUpdate={(e) => {
                      if (isCollectionPage) return;
                      const v = e.currentTarget;
                      if (v.duration > 0 && v.currentTime >= v.duration - 0.1) {
                        v.currentTime = 0;
                        v.play();
                      }
                    }}
                  />
                </div>
              </Link>
            );
          })()}

          {/* Right Links */}
          <div className="flex-1 flex justify-end items-center">
            <nav className="hidden md:flex gap-4 md:gap-8 items-center">
              {rightLinks.map((link) => (
                <div key={link.name} className="relative group text-right">
                  <div className="flex items-center justify-end group">
                    <Link
                      href={link.href}
                      className="flex items-center gap-1 text-xs uppercase tracking-[0.2em] font-medium text-white/90 hover:text-accent transition-colors duration-300 py-4 whitespace-nowrap"
                      style={{ fontFamily: '"Times New Roman", serif' }}
                    >
                      {link.dropdown && link.dropdown.length > 0 && <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />}
                      {link.name}
                    </Link>
                  </div>

                  {/* Dropdown purely CSS driven */}
                  {link.dropdown && link.dropdown.length > 0 && (
                    <div className="absolute top-full right-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto z-50">
                      <div className="w-56 bg-black/95 backdrop-blur-xl border border-white/10 rounded-none p-2 shadow-2xl text-left">
                        {link.dropdown.map(subItem => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-3 text-xs uppercase tracking-[0.1em] text-white/70 hover:text-accent hover:bg-white/5 transition-all w-full"
                            style={{ fontFamily: '"Times New Roman", serif' }}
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
                  className="flex items-center bg-transparent relative group/search"
                  onMouseMove={resetAutoClose}
                >
                  <div
                    className={cn(
                      "flex flex-col transition-all duration-500 ease-in-out border-b overflow-visible",
                      isSearchOpen ? "w-[160px] border-accent opacity-100 mr-2" : "w-0 border-transparent opacity-0 pointer-events-none"
                    )}
                  >
                    <input
                      type="text"
                      placeholder="STYLE / UNIQUE ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-none outline-none text-[10px] tracking-[0.2em] text-white w-full py-1 placeholder:text-white/30 font-medium whitespace-nowrap"
                      style={{ fontFamily: '"Times New Roman", serif' }}
                      onFocus={() => {
                        setIsSearchOpen(true);
                        resetAutoClose();
                      }}
                      autoFocus={isSearchOpen}
                    />

                    {/* Search Results Dropdown */}
                    {isSearchOpen && searchQuery.length > 1 && (
                      <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border border-white/10 mt-2 p-2 shadow-2xl z-[60] max-h-64 overflow-y-auto min-w-[200px]">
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
                              className="block px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-white hover:text-accent hover:bg-white/5 transition-all border-b border-white/5"
                              style={{ fontFamily: '"Times New Roman", serif' }}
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
                              className="block px-3 py-2 text-[10px] uppercase tracking-[0.1em] text-white hover:text-accent hover:bg-white/5 transition-all border-b border-white/5"
                              style={{ fontFamily: '"Times New Roman", serif' }}
                            >
                              <span className="gold-text">MFK-{product.id}</span>
                              <span className="block text-[9px] opacity-80">{product.name}</span>
                            </Link>
                          ))}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                    onMouseEnter={() => setIsSearchOpen(true)}
                    className="text-white hover:text-accent transition-colors duration-300 p-2"
                    title="Search"
                  >
                    <Search className="w-4 h-4" />
                  </button>
                </div>

                <a href="https://wa.me/919988393389" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent transition-colors duration-300 pointer-events-auto" title="CONTACT US">
                  {/* Icon removed as requested */}
                </a>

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
            <div className="flex items-center gap-4 md:hidden">
              <Link href="/wishlist" className="relative text-white hover:text-accent transition-colors">
                <Heart className="w-5 h-5" />
                {items.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-accent text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                    {items.length}
                  </span>
                )}
              </Link>
              <button
                className="flex-shrink-0 p-2 text-white hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Sidebar */}
      <div
        className={cn(
          "md:hidden fixed inset-0 z-[100] transition-all duration-500",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Sidebar */}
        <div
          className={cn(
            "fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-[#0a0a09] border-r border-white/10 flex flex-col transition-transform duration-500 shadow-2xl z-[110]",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Sidebar Header */}
          <div className="p-10 border-b border-white/5 bg-white/5 flex items-center justify-between">
            <Link href="/contact" className="flex items-center gap-4 group">
              <div className="w-10 h-10 flex-shrink-0 rounded-full border border-accent/20 flex items-center justify-center bg-accent/5 group-hover:bg-accent/20 transition-colors">
                <ArrowRight className="w-4 h-4 text-accent" />
              </div>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold mb-1">Welcome to</p>
                <span className="text-xs uppercase tracking-[0.2em] text-[#E8E0D0] font-bold group-hover:text-accent transition-colors">MF.Khan International</span>
              </div>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-8 right-8 p-3 text-white/60 hover:text-white bg-white/5 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Links Section */}
          <div className="flex-grow overflow-y-auto hide-scrollbar px-6 py-8">
            <div className="flex flex-col">
              {allLinks.map((link) => {
                const isExpanded = expandedLink === link.name;
                const hasDropdown = link.dropdown && link.dropdown.length > 0;

                return (
                  <div key={link.name} className="border-b border-white/5">
                    <div className="flex items-center justify-between py-5">
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm tracking-[0.2em] text-[#E8E0D0] uppercase font-medium hover:text-accent transition-colors"
                        style={{ fontFamily: '"Times New Roman", serif' }}
                      >
                        {link.name}
                      </Link>
                      {hasDropdown && (
                        <button
                          onClick={() => setExpandedLink(isExpanded ? null : link.name)}
                          className="p-2 text-white/40"
                        >
                          {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </button>
                      )}
                    </div>

                    {/* Collapsible Sub-menu */}
                    {hasDropdown && (
                      <div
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
                              className="text-[10px] uppercase tracking-[0.2em] text-white/60 hover:text-accent font-medium flex items-center gap-3"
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
                <span className="text-sm tracking-[0.2em] text-[#E8E0D0] uppercase font-medium flex items-center gap-3">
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
          <div className="p-8 border-t border-white/10 bg-[#050505] space-y-8">
            {/* Inquiry */}
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              </div>
              <div>
                <p className="text-[8px] uppercase tracking-[0.3em] text-white/30 mb-1">Inquiry </p>
                <p className="text-sm text-white font-bold tracking-widest">+91 91821 67662</p>
              </div>
            </div>

            {/* Region Select Mockup */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between p-4 bg-white/[0.03] border border-white/5 rounded-sm text-white/50 text-[9px] uppercase font-bold tracking-[0.2em]">
                <span>Ship To: INDIA</span>
                <ChevronDown className="w-3 h-3 opacity-30" />
              </div>
              <div className="flex items-center justify-between p-4 bg-white/[0.03] border border-white/5 rounded-sm text-white/50 text-[9px] uppercase font-bold tracking-[0.2em]">
                <span>Currency: INR</span>
                <ChevronDown className="w-3 h-3 opacity-30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
