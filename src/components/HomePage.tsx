import React from 'react';
import {motion} from 'motion/react';
import {ArrowRight, MessageSquare, Mail} from 'lucide-react';
import {Article, PageId} from '../types/blog';
import {AUTHOR_PORTRAIT_PATH, INSTAGRAM_HANDLE, WHATSAPP_DISPLAY} from '../data/articles';
import {
  AuthorPortraitFrame,
  InstagramFollowButton,
  RevealOnScroll,
  WhatsAppButton,
} from './MotionPrimitives';
import {ArticleBrowserSection} from './ArticleBrowserSection';

interface HomePageProps {
  onSelectArticle: (article: Article) => void;
  onNavigate: (page: PageId) => void;
}

export function HomePage({onSelectArticle, onNavigate}: HomePageProps) {
  const scrollToEssays = () => {
    const el = document.getElementById('essays-section');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else {
      onNavigate('articles');
    }
  };

  return (
    <div>
      {/* Editorial Hero Section */}
      <section className="relative py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#DC2626]/10 blur-[130px] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
            {/* Hero Copy Column */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >
              <p className="text-xs uppercase tracking-widest text-[#F87171]">
                Psychology · Behavioral Clarity · Everyday Mindfulness
              </p>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#F5F5F5] leading-[1.08] tracking-tight">
                Understanding the Quiet Patterns Beneath Everyday Life
              </h1>

              <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed max-w-xl">
                Thoughtful, grounded essays by Raaj Sharma on mental well-being,
                cognitive health, emotional boundaries, and nervous-system steadiness—written
                without rushed noise or clinical distance.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToEssays}
                  className="btn-tactile group inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium shadow-[0_0_24px_rgba(220,38,38,0.35)] hover:shadow-[0_0_34px_rgba(220,38,38,0.52)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Articles</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>

                <InstagramFollowButton
                  label={`Follow ${INSTAGRAM_HANDLE} on Instagram`}
                  variant="outline"
                />

                <WhatsAppButton
                  label={`WhatsApp: ${WHATSAPP_DISPLAY}`}
                  message="Hi Raaj, I'm reading The Mind Folio and would like to connect."
                  variant="subtle"
                />
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#8E8E8E]">
                <span>Cognitive Health</span>
                <span aria-hidden="true">·</span>
                <span>Relationships</span>
                <span aria-hidden="true">·</span>
                <span>Mindfulness</span>
                <span aria-hidden="true">·</span>
                <span>Stress & Burnout</span>
              </div>
            </motion.div>

            {/* Hero Author Spotlight Card */}
            <motion.div
              initial={{opacity: 0, scale: 0.985}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-5 flex"
            >
              <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:h-full rounded-2xl overflow-hidden bg-[#121212] border border-[#DC2626]/60 shadow-[0_0_36px_rgba(220,38,38,0.18)] flex flex-col justify-end">
                <AuthorPortraitFrame
                  src={AUTHOR_PORTRAIT_PATH}
                  alt="Raaj Sharma smiling in a black hoodie and sunglasses against a red and white mural"
                  aspectClassName=""
                  className="absolute inset-0 w-full h-full border-0 rounded-none shadow-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/35 to-transparent pointer-events-none"
                />
                <div className="relative z-10 p-6 sm:p-8 space-y-2">
                  <p className="text-xs uppercase tracking-widest text-[#F87171]">
                    Author Spotlight
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F5F5]">
                    Raaj Sharma
                  </p>
                  <p className="text-sm text-[#D4D4D4] leading-relaxed">
                    Exploring behavioral patterns, emotional resilience, and mindful clarity.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Essays Grid on Home */}
      <ArticleBrowserSection onSelectArticle={onSelectArticle} />

      {/* Brief About the Author Preview */}
      <section className="py-16 sm:py-24 border-t border-white/10 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-12">
              <div className="lg:col-span-5">
                <AuthorPortraitFrame
                  src={AUTHOR_PORTRAIT_PATH}
                  alt="Author portrait of Raaj Sharma"
                  aspectClassName="aspect-[4/4] lg:aspect-auto lg:h-full min-h-[300px]"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                <p className="text-xs uppercase tracking-widest text-[#F87171]">
                  About the Author
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F5F5F5] leading-tight">
                  Written for Curious Minds Seeking Depth Over Quick Fixes
                </h2>
                <p className="text-base text-[#B8B8B8] leading-relaxed">
                  Curated by Raaj Sharma, The Mind Folio bridges evidence-based psychology
                  with calm, reflective prose. Each essay invites you to examine how
                  attention, attachment, and stress shape daily decisions—at a pace that
                  respects your nervous system.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <InstagramFollowButton
                    label={`Follow ${INSTAGRAM_HANDLE} on Instagram`}
                    variant="primary"
                  />

                  <WhatsAppButton
                    label="Chat on WhatsApp • 8595326853"
                    message="Hi Raaj, I'd love to chat about an essay on The Mind Folio."
                    variant="outline"
                  />

                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] hover:bg-[#1E1E1E] text-[#F5F5F5] border border-white/15 hover:border-[#DC2626]/70 text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    <span>Read Author Bio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('feedback')}
                    className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] hover:bg-[#1E1E1E] text-[#F5F5F5] border border-white/15 hover:border-[#DC2626]/70 text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-[#F87171]" />
                    <span>Leave Feedback</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#161616] hover:bg-[#1E1E1E] text-[#F5F5F5] border border-white/15 hover:border-[#DC2626]/70 text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#F87171]" />
                    <span>Contact Us</span>
                  </button>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
