import React, {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {Instagram, ArrowUpRight} from 'lucide-react';
import {
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/articles';
import {Article} from '../types/blog';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealOnScroll({children, className = '', delay = 0}: RevealOnScrollProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.08}}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface InstagramFollowButtonProps {
  label?: string;
  variant?: 'primary' | 'outline' | 'subtle';
  className?: string;
}

export function InstagramFollowButton({
  label = 'Follow on Instagram',
  variant = 'outline',
  className = '',
}: InstagramFollowButtonProps) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 360);
  };

  const baseStyles =
    'btn-tactile group inline-flex items-center justify-center gap-2.5 rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer';

  const variantStyles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white border border-[#EF4444]/40 shadow-[0_0_22px_rgba(220,38,38,0.28)] hover:shadow-[0_0_32px_rgba(220,38,38,0.5)] hover:from-[#EF4444] hover:to-[#DC2626]'
      : variant === 'subtle'
      ? 'bg-[#121212] text-[#F5F5F5] border border-white/10 hover:border-[#DC2626]/70 hover:bg-[#1A1A1A] hover:shadow-[0_0_20px_rgba(220,38,38,0.22)]'
      : 'bg-[#121212] text-[#F5F5F5] border border-[#7F1D1D] hover:border-[#DC2626] hover:bg-[#1C0D0E] hover:shadow-[0_0_26px_rgba(220,38,38,0.34)]';

  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={`${label} (${INSTAGRAM_HANDLE})`}
      className={`${baseStyles} ${variantStyles} ${
        clicked ? 'ring-2 ring-[#DC2626]/70 ring-offset-2 ring-offset-[#0A0A0A]' : ''
      } ${className}`}
    >
      <Instagram className="w-4 h-4 text-[#F87171] group-hover:text-white group-hover:scale-110 transition-transform duration-200" />
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
    </a>
  );
}

interface EditorialCoverVisualProps {
  article: Article;
  className?: string;
}

export function EditorialCoverVisual({article, className = ''}: EditorialCoverVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (article.image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#121212] ${className}`}>
        <img
          src={article.image}
          alt={article.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent pointer-events-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#161616] via-[#0F0F0F] to-[#1D0B0D] flex flex-col justify-between p-6 border-b border-white/10 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 320 220"
        className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
        fill="none"
      >
        <circle cx="240" cy="70" r="68" stroke="#7F1D1D" strokeWidth="1" />
        <circle cx="240" cy="70" r="42" stroke="#DC2626" strokeWidth="0.75" strokeDasharray="3 4" />
        <line x1="28" y1="184" x2="292" y2="184" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        {article.motifVariant === 'dialogue' ? (
          <>
            <rect x="44" y="48" width="96" height="96" rx="48" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <rect x="108" y="48" width="96" height="96" rx="48" stroke="#DC2626" strokeWidth="1" />
          </>
        ) : (
          <>
            <polygon points="160,34 214,158 106,158" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <line x1="160" y1="22" x2="160" y2="178" stroke="#DC2626" strokeWidth="1" />
          </>
        )}
      </svg>
      <span className="relative z-10 text-xs font-mono tracking-wider text-[#B8B8B8]">
        {article.issueNumber}
      </span>
      <p className="relative z-10 font-editorial text-xl text-[#F5F5F5]/90 leading-snug max-w-[18ch]">
        {article.title}
      </p>
    </div>
  );
}

interface AuthorPortraitFrameProps {
  src: string;
  alt?: string;
  className?: string;
  aspectClassName?: string;
}

export function AuthorPortraitFrame({
  src,
  alt = 'Raaj Sharma — Founder and writer of The Mind Folio psychology blog',
  className = '',
  aspectClassName = 'aspect-[4/4]',
}: AuthorPortraitFrameProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-[#121212] border border-[#DC2626]/55 hover:border-[#DC2626] shadow-[0_0_28px_rgba(220,38,38,0.16)] hover:shadow-[0_0_38px_rgba(220,38,38,0.32)] transition-all duration-300 ${aspectClassName} ${className}`}
    >
      {!imgError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#161616] to-[#260D0F] p-6 text-center">
          <span className="font-editorial text-2xl text-[#F5F5F5]">Raaj Sharma</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/10 to-transparent pointer-events-none"
      />
    </div>
  );
}

export function WhatsAppIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .5-.1.6l-.4.5c.4.8 1.1 1.5 1.9 1.9l.5-.4c.2-.2.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.7-.6.2-1.5.2-2.6-.3-1.4-.6-2.7-1.9-3.3-3.3-.5-1.1-.5-2-.2-2.6z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: 'primary' | 'outline' | 'subtle';
  className?: string;
}

export function WhatsAppButton({
  label = `WhatsApp: ${WHATSAPP_DISPLAY}`,
  message = "Hi Raaj, I'm visiting The Mind Folio and would love to connect.",
  variant = 'outline',
  className = '',
}: WhatsAppButtonProps) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 360);
  };

  const baseStyles =
    'btn-tactile group inline-flex items-center justify-center gap-2.5 rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer';

  const variantStyles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#DC2626] to-[#B91C1C] text-white border border-[#EF4444]/40 shadow-[0_0_22px_rgba(220,38,38,0.28)] hover:shadow-[0_0_32px_rgba(220,38,38,0.5)] hover:from-[#EF4444] hover:to-[#DC2626]'
      : variant === 'subtle'
      ? 'bg-[#121212] text-[#F5F5F5] border border-white/10 hover:border-[#DC2626]/70 hover:bg-[#1A1A1A] hover:shadow-[0_0_20px_rgba(220,38,38,0.22)]'
      : 'bg-[#121212] text-[#F5F5F5] border border-[#7F1D1D] hover:border-[#DC2626] hover:bg-[#1C0D0E] hover:shadow-[0_0_26px_rgba(220,38,38,0.34)]';

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={`${label} (opens WhatsApp in new tab)`}
      className={`${baseStyles} ${variantStyles} ${
        clicked ? 'ring-2 ring-[#DC2626]/70 ring-offset-2 ring-offset-[#0A0A0A]' : ''
      } ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 text-[#F87171] group-hover:text-white group-hover:scale-110 transition-transform duration-200" />
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
    </a>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl("Hi Raaj, I'm reading The Mind Folio and wanted to reach out.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${WHATSAPP_DISPLAY})`}
      className="btn-tactile group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-11 px-4 rounded-xl bg-[#121212]/95 backdrop-blur-md text-[#F5F5F5] border border-[#DC2626]/70 hover:border-[#EF4444] hover:bg-[#1C0D0E] shadow-[0_8px_30px_rgba(0,0,0,0.6),0_0_22px_rgba(220,38,38,0.28)] hover:shadow-[0_10px_34px_rgba(220,38,38,0.45)] text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer"
    >
      <WhatsAppIcon className="w-4 h-4 text-[#F87171] group-hover:text-white group-hover:scale-110 transition-transform duration-200" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
      <span className="font-mono text-xs text-[#F87171] group-hover:text-white tabular-nums">
        8595326853
      </span>
    </a>
  );
}

