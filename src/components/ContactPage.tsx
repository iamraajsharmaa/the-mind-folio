import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Send, CheckCircle2, AlertCircle, Mail, Clock, MessageCircle} from 'lucide-react';
import {
  AUTHOR_PORTRAIT_PATH,
  CONTACT_EMAIL,
  INSTAGRAM_HANDLE,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/articles';
import {
  AuthorPortraitFrame,
  InstagramFollowButton,
  RevealOnScroll,
  WhatsAppButton,
  WhatsAppIcon,
} from './MotionPrimitives';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentName, setSentName] = useState<string | null>(null);

  const dynamicWhatsAppMessage = (() => {
    const parts: string[] = [];
    if (name.trim()) parts.push(`Name: ${name.trim()}`);
    if (subject.trim()) parts.push(`Subject: ${subject.trim()}`);
    if (message.trim()) parts.push(`Message: ${message.trim()}`);
    if (parts.length === 0) {
      return "Hi Raaj, I'm reaching out from The Mind Folio Contact page.";
    }
    return `Hi Raaj, I'm contacting you via The Mind Folio.\n${parts.join('\n')}`;
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so we can reply.');
      return;
    }

    if (trimmedSubject.length < 3) {
      setError('Please add a brief subject for your message.');
      return;
    }

    if (trimmedMessage.length < 15) {
      setError('Please write a message of at least 15 characters.');
      return;
    }

    setSentName(trimmedName);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl space-y-4 mb-12"
        >
          <p className="text-xs uppercase tracking-widest text-[#F87171]">
            Contact Us
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5F5] leading-tight">
            Start a Quiet Conversation
          </h1>
          <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed">
            Whether you have an inquiry about an essay, a speaking or collaboration
            proposal, or a thoughtful note to share, feel free to write below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Form */}
          <RevealOnScroll className="lg:col-span-7">
            <div className="p-7 sm:p-9 rounded-2xl bg-[#121212] border border-white/10">
              {sentName ? (
                <motion.div
                  initial={{opacity: 0, scale: 0.98}}
                  animate={{opacity: 1, scale: 1}}
                  className="py-10 text-center space-y-5"
                >
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#18221A] border border-emerald-500/40 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F5F5]">
                      Message Received, {sentName}
                    </h2>
                    <p className="text-sm text-[#B8B8B8] leading-relaxed">
                      Thank you for reaching out to The Mind Folio. Raaj reviews reader
                      correspondence personally and typically responds within two business days.
                    </p>
                  </div>
                  <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSentName(null)}
                      className="btn-tactile px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium cursor-pointer"
                    >
                      Send Another Message
                    </button>
                    <InstagramFollowButton label="Follow on Instagram" variant="outline" />
                    <WhatsAppButton
                      label={`WhatsApp: ${WHATSAPP_DISPLAY}`}
                      message={`Hi Raaj, this is ${sentName}. I just sent a note via The Mind Folio contact form.`}
                      variant="subtle"
                    />
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{opacity: 0, y: -6}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0}}
                        role="alert"
                        className="p-4 rounded-xl bg-[#260D0F] border border-[#DC2626]/60 flex items-start gap-3 text-sm text-[#FCA5A5]"
                      >
                        <AlertCircle className="w-5 h-5 text-[#F87171] shrink-0 mt-0.5" />
                        <span>{error}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D4]">
                        Name <span className="text-[#F87171]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#5E5E5E] outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D4]">
                        Email <span className="text-[#F87171]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#5E5E5E] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#D4D4D4]">
                      Subject <span className="text-[#F87171]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Essay inquiry, speaking request, or editorial note"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#5E5E5E] outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#D4D4D4]">
                      Message <span className="text-[#F87171]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#5E5E5E] outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3.5">
                    <button
                      type="submit"
                      className="btn-tactile w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium shadow-[0_0_24px_rgba(220,38,38,0.32)] hover:shadow-[0_0_32px_rgba(220,38,38,0.52)] cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>

                    <WhatsAppButton
                      label="Send via WhatsApp • 8595326853"
                      message={dynamicWhatsAppMessage}
                      variant="outline"
                      className="w-full sm:w-auto py-3"
                    />
                  </div>
                </form>
              )}
            </div>
          </RevealOnScroll>

          {/* Connect Directly with Raaj Sharma Profile Card + Channels */}
          <RevealOnScroll delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-2xl bg-[#121212] border border-[#DC2626]/45 shadow-[0_0_28px_rgba(220,38,38,0.12)] space-y-6">
              <div className="flex items-center gap-4">
                <AuthorPortraitFrame
                  src={AUTHOR_PORTRAIT_PATH}
                  alt="Raaj Sharma profile portrait"
                  aspectClassName="w-20 h-20 shrink-0 rounded-xl"
                />
                <div className="space-y-1 min-w-0">
                  <p className="text-xs uppercase tracking-wider text-[#F87171]">
                    Direct Profile
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#F5F5F5]">
                    Connect Directly with Raaj Sharma
                  </h2>
                  <p className="text-xs text-[#A3A3A3]">
                    Founder &amp; Writer · {INSTAGRAM_HANDLE}
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#B8B8B8] leading-relaxed">
                Follow daily psychology reflections, visual notes, and upcoming essay
                announcements directly on Instagram.
              </p>

              <div className="space-y-3">
                <InstagramFollowButton
                  label={`Follow ${INSTAGRAM_HANDLE} on Instagram`}
                  variant="primary"
                  className="w-full"
                />
                <WhatsAppButton
                  label={`Chat on WhatsApp • ${WHATSAPP_DISPLAY}`}
                  message={dynamicWhatsAppMessage}
                  variant="outline"
                  className="w-full"
                />
              </div>

              <div className="pt-5 border-t border-white/10 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <WhatsAppIcon className="w-4 h-4 text-[#F87171] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider text-[#888888]">
                      WhatsApp Direct
                    </p>
                    <a
                      href={buildWhatsAppUrl("Hi Raaj, I'd like to connect regarding The Mind Folio.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#F5F5F5] hover:text-[#F87171] underline decoration-[#7F1D1D] underline-offset-4 transition-colors tabular-nums"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-[#F87171] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider text-[#888888]">
                      Editorial Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[#F5F5F5] hover:text-[#F87171] underline decoration-[#7F1D1D] underline-offset-4 transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#F87171] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider text-[#888888]">
                      Response Rhythm
                    </p>
                    <p className="text-[#B8B8B8]">
                      Thoughtful replies within 24–48 hours, Monday through Friday.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle className="w-4 h-4 text-[#F87171] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-wider text-[#888888]">
                      Inquiries Welcome
                    </p>
                    <p className="text-[#B8B8B8]">
                      Guest psychology columns, podcast interviews, mental-health
                      workshops, and reader questions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  );
}
