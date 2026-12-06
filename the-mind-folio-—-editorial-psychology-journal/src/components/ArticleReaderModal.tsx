import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {X, MessageSquare, Clock, BookOpen, ArrowLeft} from 'lucide-react';
import {Article} from '../types/blog';

interface ArticleReaderModalProps {
  article: Article | null;
  onClose: () => void;
  onLeaveFeedback: (articleTitle: string) => void;
}

export function ArticleReaderModal({
  article,
  onClose,
  onLeaveFeedback,
}: ArticleReaderModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setProgress(0);
    setImgFailed(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [article?.id]);

  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setProgress(100);
      return;
    }
    setProgress(Math.min(100, Math.max(0, (el.scrollTop / maxScroll) * 100)));
  };

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          key="reader-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.22}}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            key={article.id}
            initial={{opacity: 0, y: 24, scale: 0.985}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 18, scale: 0.985}}
            transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
            className="relative w-full max-w-4xl h-full sm:h-[92vh] bg-[#0D0D0D] sm:border sm:border-white/10 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Top Bar + Crimson Reading Progress */}
            <div className="shrink-0 bg-[#0D0D0D]/95 backdrop-blur border-b border-white/10">
              <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-tactile inline-flex items-center gap-2 text-sm text-[#B8B8B8] hover:text-white px-3 py-1.5 rounded-lg border border-white/10 hover:border-[#DC2626]/60 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Essays</span>
                </button>

                <div className="hidden sm:flex items-center gap-2.5 text-xs text-[#9A9A9A]">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close essay reader"
                  className="btn-tactile p-2 rounded-lg text-[#B8B8B8] hover:text-white hover:bg-[#1A1A1A] border border-transparent hover:border-white/15 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="h-[2px] w-full bg-white/5">
                <div
                  className="h-full bg-gradient-to-r from-[#991B1B] via-[#DC2626] to-[#F43F5E] transition-[width] duration-100 ease-out"
                  style={{width: `${progress}%`}}
                />
              </div>
            </div>

            {/* Scrollable Editorial Essay Canvas */}
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="flex-1 overflow-y-auto px-5 sm:px-10 md:px-14 py-10 sm:py-12"
            >
              <article className="max-w-2xl mx-auto">
                {/* Unboxed Editorial Metadata */}
                <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-wider uppercase text-[#B8B8B8] mb-5">
                  <span className="text-[#F87171] font-medium">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#888888]" />
                    {article.readingTimeMinutes} min read
                  </span>
                </div>

                <h1
                  id="article-reader-title"
                  className="font-editorial text-3xl sm:text-4xl md:text-[2.75rem] font-semibold text-[#F5F5F5] leading-[1.15] tracking-tight"
                >
                  {article.title}
                </h1>

                <p className="mt-4 text-lg sm:text-xl text-[#B8B8B8] leading-relaxed font-normal">
                  {article.subtitle}
                </p>

                <div className="my-8 border-b border-white/10" />

                {/* Essay Visual Figure */}
                {article.image && !imgFailed && (
                  <figure className="mb-10">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121212] aspect-[16/10]">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2.5 text-xs font-serif italic text-[#8E8E8E]">
                      {article.imageCaption}
                    </figcaption>
                  </figure>
                )}

                {/* Opening Excerpt & Prose with Drop Cap */}
                <div className="space-y-10 text-[16px] sm:text-[17px] leading-[1.8] text-[#D4D4D4]">
                  {article.sections.map((section, sectionIdx) => (
                    <section key={section.heading} className="space-y-5">
                      <h2 className="font-editorial text-2xl sm:text-[1.65rem] font-medium text-[#F5F5F5] pt-2">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className={
                            sectionIdx === 0 && pIdx === 0 ? 'editorial-dropcap' : ''
                          }
                        >
                          {paragraph}
                        </p>
                      ))}

                      {sectionIdx === 0 && (
                        <blockquote className="my-10 py-7 border-y border-[#7F1D1D]/60 text-center">
                          <p className="font-editorial italic text-xl sm:text-2xl text-[#F5F5F5] leading-relaxed max-w-xl mx-auto">
                            “{article.pullQuote}”
                          </p>
                        </blockquote>
                      )}
                    </section>
                  ))}
                </div>

                {/* Key Psychological Reflections */}
                <div className="mt-12 p-6 sm:p-8 rounded-xl bg-[#141414] border border-white/10">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#F5F5F5] mb-4">
                    <BookOpen className="w-4 h-4 text-[#DC2626]" />
                    <span>Key Psychological Reflections</span>
                  </div>
                  <ul className="space-y-3 text-sm sm:text-[15px] text-[#C8C8C8] leading-relaxed">
                    {article.keyReflections.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="font-mono text-xs text-[#F87171] pt-1 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Grounded Citations */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs uppercase tracking-widest text-[#888888] mb-3">
                    References & Further Reading
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#9A9A9A] leading-relaxed">
                    {article.citations.map((citation, idx) => (
                      <li key={idx}>
                        <span className="font-mono text-[#777777] mr-2">[{idx + 1}]</span>
                        {citation}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Reader Actions */}
                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onLeaveFeedback(article.title);
                    }}
                    className="btn-tactile inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium shadow-[0_0_24px_rgba(220,38,38,0.3)] hover:shadow-[0_0_32px_rgba(220,38,38,0.48)] cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Share Feedback on This Essay</span>
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-tactile inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#161616] hover:bg-[#1E1E1E] text-[#E5E5E5] border border-white/10 hover:border-white/25 text-sm font-medium cursor-pointer"
                  >
                    <span>Return to Journal</span>
                  </button>
                </div>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
