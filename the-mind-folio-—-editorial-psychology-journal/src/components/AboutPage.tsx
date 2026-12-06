import React from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Mail} from 'lucide-react';
import {PageId} from '../types/blog';
import {AUTHOR_PORTRAIT_PATH, INSTAGRAM_HANDLE, WHATSAPP_DISPLAY} from '../data/articles';
import {
  AuthorPortraitFrame,
  InstagramFollowButton,
  RevealOnScroll,
  WhatsAppButton,
} from './MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const EDITORIAL_PILLARS = [
  {
    index: '01.',
    title: 'Grounded Behavioral Science',
    description:
      'Every essay draws from peer-reviewed cognitive psychology, attachment theory, and stress physiology—translated into clear language without losing conceptual accuracy.',
  },
  {
    index: '02.',
    title: 'Calm Over Performative Hustle',
    description:
      'Rather than offering rigid productivity hacks, we examine why human nervous systems resist haste and how sustainable clarity grows out of steady emotional regulation.',
  },
  {
    index: '03.',
    title: 'Practical Self-Observation',
    description:
      'Each piece closes with concrete psychological reflections you can observe in your own conversations, focus habits, and quiet daily transitions.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Header + Author Intro */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-10 lg:gap-14">
            <motion.div
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-7 flex flex-col justify-center space-y-6"
            >
              <p className="text-xs uppercase tracking-widest text-[#F87171]">
                About Raaj Sharma & The Mind Folio
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5F5] leading-[1.12]">
                A Quiet Reading Room for Psychological Understanding
              </h1>
              <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed">
                Founded and written by <span className="text-[#F5F5F5] font-medium">Raaj Sharma</span>,
                The Mind Folio is an independent editorial journal created for readers who
                want deeper insight into how the mind thinks, connects, protects itself,
                and recovers.
              </p>
              <p className="text-base text-[#A3A3A3] leading-relaxed">
                Much of modern mental-health writing swings between sterile academic
                papers and oversimplified social media slogans. Our mission sits gently
                between the two: unhurried essays rooted in psychological research,
                shaped with warmth, honesty, and respect for the complexity of real life.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <InstagramFollowButton
                  label={`Connect on Instagram (${INSTAGRAM_HANDLE})`}
                  variant="primary"
                />

                <WhatsAppButton
                  label={`WhatsApp: ${WHATSAPP_DISPLAY}`}
                  message="Hi Raaj, I just read about The Mind Folio and wanted to connect with you."
                  variant="outline"
                />

                <button
                  type="button"
                  onClick={() => onNavigate('articles')}
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#141414] hover:bg-[#1D1D1D] text-[#F5F5F5] border border-white/15 hover:border-[#DC2626]/65 text-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  <span>Browse Essays</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, scale: 0.985}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-5"
            >
              <figure className="h-full flex flex-col">
                <AuthorPortraitFrame
                  src={AUTHOR_PORTRAIT_PATH}
                  alt="Raaj Sharma — Founder and psychology writer at The Mind Folio"
                  aspectClassName="aspect-[4/4] lg:aspect-auto lg:h-full min-h-[340px]"
                />
                <figcaption className="mt-3 text-xs font-serif italic text-[#888888]">
                  Raaj Sharma — Psychology writer, curator, and creator of The Mind Folio.
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy & Reader Value Pillars */}
      <section className="py-16 sm:py-20 border-t border-white/10 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="max-w-2xl space-y-3 mb-12">
              <p className="text-xs uppercase tracking-widest text-[#F87171]">
                Editorial Philosophy
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F5F5F5]">
                What Readers Can Expect in Every Issue
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {EDITORIAL_PILLARS.map((pillar, idx) => (
              <RevealOnScroll key={pillar.title} delay={idx * 0.07}>
                <div className="h-full p-7 rounded-xl bg-[#121212] border border-white/10 hover:border-[#7F1D1D] transition-colors duration-300 space-y-4">
                  <span className="font-mono text-sm text-[#F87171] tabular-nums">
                    {pillar.index}
                  </span>
                  <h3 className="font-editorial text-2xl font-medium text-[#F5F5F5]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#B8B8B8] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Author Note & Direct Contact Strip */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="p-8 sm:p-12 rounded-2xl bg-[#121212] border border-white/10 space-y-6">
              <p className="text-xs uppercase tracking-widest text-[#F87171]">
                A Note on Scope & Care
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F5F5F5]">
                Reflective Education, Never a Replacement for Clinical Care
              </h2>
              <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
                Essays published on The Mind Folio are written for educational reflection
                and self-inquiry. While grounded in psychological literature, they are not
                a substitute for individualized psychotherapy or medical diagnosis. If you
                are navigating acute distress, please reach out to a licensed mental health
                professional in your community.
              </p>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Raaj</span>
                </button>
                <InstagramFollowButton label="Follow on Instagram" variant="subtle" />
                <WhatsAppButton
                  label="Chat on WhatsApp • 8595326853"
                  message="Hi Raaj, I have a question after reading your About page on The Mind Folio."
                  variant="outline"
                />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
