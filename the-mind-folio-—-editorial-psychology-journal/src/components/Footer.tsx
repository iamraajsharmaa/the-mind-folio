import React from 'react';
import {PageId} from '../types/blog';
import {InstagramFollowButton, WhatsAppButton} from './MotionPrimitives';
import {CONTACT_EMAIL, WHATSAPP_DISPLAY, buildWhatsAppUrl} from '../data/articles';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const FOOTER_LINKS: {id: PageId; label: string}[] = [
  {id: 'home', label: 'Home'},
  {id: 'articles', label: 'Articles'},
  {id: 'about', label: 'About'},
  {id: 'feedback', label: 'Feedback'},
  {id: 'contact', label: 'Contact Us'},
];

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-editorial text-2xl font-semibold text-[#F5F5F5] hover:text-white transition-colors cursor-pointer"
            >
              The Mind Folio
            </button>
            <p className="text-sm text-[#A3A3A3] leading-relaxed max-w-md">
              An independent editorial psychology journal dedicated to cognitive clarity,
              emotional boundaries, nervous-system literacy, and calm self-inquiry.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <InstagramFollowButton label="Follow on Instagram" variant="outline" />
              <WhatsAppButton
                label="WhatsApp • 8595326853"
                message="Hi Raaj, I'm reaching out from The Mind Folio."
                variant="subtle"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#888888]">
              Journal Pages
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-[#B8B8B8] hover:text-[#F87171] transition-colors duration-150 active:scale-95 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#888888]">
              Editorial Correspondence
            </h3>
            <p className="text-sm text-[#A3A3A3] leading-relaxed">
              Questions about an essay, speaking requests, or thoughtful reader notes are always welcome.
            </p>
            <div className="space-y-2 text-sm text-[#F5F5F5]">
              <p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="underline decoration-[#7F1D1D] underline-offset-4 hover:decoration-[#DC2626] hover:text-[#F87171] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p>
                <a
                  href={buildWhatsAppUrl("Hi Raaj, I'd love to connect regarding The Mind Folio.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs sm:text-sm underline decoration-[#7F1D1D] underline-offset-4 hover:decoration-[#DC2626] hover:text-[#F87171] transition-colors tabular-nums"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#737373]">
          <p>© {new Date().getFullYear()} The Mind Folio · Curated by Raaj Sharma</p>
          <p>Thoughtful psychology writing for everyday stillness.</p>
        </div>
      </div>
    </footer>
  );
}
