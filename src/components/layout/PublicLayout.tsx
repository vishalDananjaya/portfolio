import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from './Header';
import { SearchOverlay } from './SearchOverlay';
import { ConnectModal } from './ConnectModal';
import { useCMS } from '../../context/CMSContext';

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { siteSettings } = useCMS();
  const [searchOpen, setSearchOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenConnect={() => setConnectOpen(true)}
      />

      <main className="flex-1 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pb-16 pt-4">
        {children}
      </main>

      <footer className="border-t border-[#1E1E1E] py-6">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A1A1AA]">
          <p>{siteSettings.footer_text}</p>
          <div className="flex items-center gap-4">
            <Link to="/connect" className="hover:text-[#A3D245] transition-colors">
              Connect
            </Link>
            <Link to="/admin" className="hover:text-[#A3D245] transition-colors">
              Admin CMS
            </Link>
          </div>
        </div>
      </footer>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <ConnectModal open={connectOpen} onClose={() => setConnectOpen(false)} />
    </div>
  );
};
