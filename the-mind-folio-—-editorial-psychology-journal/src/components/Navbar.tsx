import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Menu, X, BookOpen} from 'lucide-react';
import {PageId} from '../types/blog';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenLatestEssay: () => void;
}

const NAV_ITEMS: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'articles', label: 'Articles'},
  {id: 'about', label: 'About'},
  {id: 'feedback', label: 'Feedback'},
  {id: 'contact', label: 'Contact Us'},
];

export function Navbar({activePage, onNavigate, onOpenLatestEssay}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#F5F5F5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          The Mind Folio
        </button>

        {/* Zone 2: 5 Single-Line Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                  isActive
                    ? 'text-[#F5F5F5]'
                    : 'text-[#A3A3A3] hover:text-[#F5F5F5]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{type: 'spring', stiffness: 420, damping: 32}}
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#DC2626] rounded-full shadow-[0_0_10px_rgba(220,38,38,0.65)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenLatestEssay();
            }}
            className="btn-tactile hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-xs font-medium shadow-[0_0_18px_rgba(220,38,38,0.28)] hover:shadow-[0_0_26px_rgba(220,38,38,0.48)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Latest Essay</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#141414] border border-white/10 hover:border-[#DC2626]/60 text-[#F5F5F5] active:scale-95 transition-all cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden border-t border-white/10 bg-[#0D0D0D] px-4 py-4 space-y-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left text-sm font-medium transition-colors active:scale-[0.98] cursor-pointer ${
                    isActive
                      ? 'bg-[#1D0B0D] text-white border border-[#7F1D1D]'
                      : 'text-[#B8B8B8] hover:text-white hover:bg-[#151515]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs text-[#F87171]">Active</span>}
                </button>
              );
            })}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenLatestEssay();
                }}
                className="btn-tactile w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Latest Essay</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
