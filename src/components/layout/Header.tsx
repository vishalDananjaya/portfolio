import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';
import { useCMS } from '../../context/CMSContext';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenConnect: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch, onOpenConnect }) => {
  const { siteSettings } = useCMS();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const visibleLinks = (siteSettings.nav_links || []).filter((l) => l.visible);
  const accent = siteSettings.primary_accent || '#A3D245';
  const logoBg = siteSettings.logo_bg_color || accent;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-white/10'
          : 'bg-black border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Logo + Nav Links + Search Icon */}
        <div className="flex items-center gap-5 sm:gap-7">
          <Link
            to="/"
            className="flex items-center justify-center w-8 h-8 rounded-[9px] shrink-0 overflow-hidden transition-transform hover:scale-105"
            style={{ backgroundColor: logoBg }}
            aria-label={siteSettings.site_name}
          >
            {siteSettings.logo_url ? (
              <img
                src={siteSettings.logo_url}
                alt={siteSettings.site_name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center relative">
                <span className="text-black font-extrabold text-xs tracking-tighter">VD</span>
              </div>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6">
            {visibleLinks.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`relative text-[13px] font-medium transition-colors py-1 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={onOpenSearch}
              className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors flex items-center gap-1.5"
              title="Search (Ctrl+K)"
              aria-label="Open global search"
            >
              <Search className="w-4 h-4" />
            </button>
          </nav>
        </div>

        {/* Far Right: Connect CTA + Mobile Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="md:hidden p-2 rounded-lg text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenConnect}
            className="px-4 py-1.5 rounded-[9px] text-[13px] font-semibold text-black transition-all hover:brightness-110 active:scale-95"
            style={{ backgroundColor: accent }}
          >
            {siteSettings.connect_label || 'Connect'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#262626] bg-[#0a0a0a]/95 backdrop-blur-xl px-4 py-4 space-y-1.5">
          {visibleLinks.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1E1E1E] text-[#A3D245]'
                    : 'text-[#A1A1AA] hover:text-white hover:bg-[#141414]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};
