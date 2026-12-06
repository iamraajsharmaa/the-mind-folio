import React, {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {CheckCircle2, Star, Send, AlertCircle} from 'lucide-react';
import {ARTICLES, INITIAL_REFLECTIONS} from '../data/articles';
import {ReaderReflection} from '../types/blog';
import {RevealOnScroll} from './MotionPrimitives';

const STORAGE_KEY = 'mind_folio_reader_reflections_v1';

interface FeedbackPageProps {
  preselectedArticleTitle?: string;
}

export function FeedbackPage({preselectedArticleTitle}: FeedbackPageProps) {
  const [reflections, setReflections] = useState<ReaderReflection[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read issues and fall back cleanly
    }
    return INITIAL_REFLECTIONS;
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [articleTitle, setArticleTitle] = useState(
    preselectedArticleTitle || ARTICLES[0].title,
  );
  const [rating, setRating] = useState<number>(5);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedArticleTitle) {
      setArticleTitle(preselectedArticleTitle);
    }
  }, [preselectedArticleTitle]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections));
    } catch {
      // Ignore storage write quota errors
    }
  }, [reflections]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address or leave the email field blank.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setError('Please share at least a sentence of feedback (10+ characters).');
      return;
    }

    const newReflection: ReaderReflection = {
      id: `ref-${Date.now()}`,
      name: trimmedName,
      articleTitle,
      rating,
      message: trimmedMessage,
      createdAt: 'Just now',
    };

    setReflections((prev) => [newReflection, ...prev]);
    setName('');
    setEmail('');
    setRating(5);
    setMessage('');
    setSubmitted(true);
  };

  const articleOptions = [
    ...ARTICLES.map((a) => a.title),
    'General Journal Reflection',
    'Topic Request for Future Essay',
  ];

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
            Reader Reflections
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5F5] leading-tight">
            Share Your Feedback
          </h1>
          <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed">
            Your thoughts help shape future essays. Let us know which ideas resonated,
            what felt unclear, or what psychological topic you would like explored next.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Feedback Form */}
          <RevealOnScroll className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-7 sm:p-9 rounded-2xl bg-[#121212] border border-white/10 space-y-6"
            >
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{opacity: 0, y: -8}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0}}
                    role="status"
                    className="p-4 rounded-xl bg-[#18221A] border border-emerald-500/40 flex items-start gap-3 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-medium text-white">
                        Thank you—your reflection has been added.
                      </p>
                      <p className="text-xs text-emerald-200/80">
                        You can view your note immediately in the Recent Reader Reflections list.
                      </p>
                    </div>
                  </motion.div>
                )}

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
                  <label htmlFor="feedback-name" className="block text-xs font-medium text-[#D4D4D4]">
                    Your Name <span className="text-[#F87171]">*</span>
                  </label>
                  <input
                    id="feedback-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="e.g., Aarav Mehta"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#5E5E5E] outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="feedback-email" className="block text-xs font-medium text-[#D4D4D4]">
                    Email <span className="text-[#737373]">(Optional)</span>
                  </label>
                  <input
                    id="feedback-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#5E5E5E] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="feedback-article" className="block text-xs font-medium text-[#D4D4D4]">
                  Essay or Topic
                </label>
                <select
                  id="feedback-article"
                  value={articleTitle}
                  onChange={(e) => setArticleTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] outline-none transition-colors cursor-pointer"
                >
                  {articleOptions.map((option) => (
                    <option key={option} value={option} className="bg-[#121212] text-[#F5F5F5]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5">
                <span className="block text-xs font-medium text-[#D4D4D4]">
                  How deeply did this resonate?
                </span>
                <div className="flex items-center gap-2" role="group" aria-label="Essay resonance rating">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const active = value <= rating;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} out of 5`}
                        aria-pressed={rating === value}
                        className={`btn-tactile w-11 h-11 rounded-lg flex items-center justify-center border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#260D0F] border-[#DC2626] text-[#F87171]'
                            : 'bg-[#0B0B0B] border-white/10 text-[#6B6B6B] hover:border-white/25 hover:text-[#B8B8B8]'
                        }`}
                      >
                        <Star
                          className="w-4 h-4"
                          fill={active ? 'currentColor' : 'none'}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-mono text-[#9A9A9A] tabular-nums">
                    {rating} / 5
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="feedback-message" className="block text-xs font-medium text-[#D4D4D4]">
                  Your Reflection <span className="text-[#F87171]">*</span>
                </label>
                <textarea
                  id="feedback-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Share a thought, takeaway, or question sparked by the essay..."
                  className="w-full px-4 py-3 rounded-lg bg-[#0B0B0B] border border-white/15 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#5E5E5E] outline-none transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="btn-tactile w-full inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium shadow-[0_0_24px_rgba(220,38,38,0.3)] hover:shadow-[0_0_32px_rgba(220,38,38,0.5)] cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Reflection</span>
              </button>
            </form>
          </RevealOnScroll>

          {/* Recent Reader Reflections Feed */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h2 className="font-editorial text-2xl font-semibold text-[#F5F5F5]">
                Recent Reader Reflections
              </h2>
              <span className="text-xs font-mono text-[#888888] tabular-nums">
                {reflections.length} Notes
              </span>
            </div>

            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {reflections.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{opacity: 0, y: 12}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                    className="p-6 rounded-xl bg-[#121212] border border-white/10 hover:border-[#7F1D1D]/80 transition-colors space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-[#A3A3A3]">
                        <span className="text-sm font-medium text-[#F5F5F5]">
                          {item.name}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.createdAt}</span>
                      </div>

                      <div
                        className="flex items-center gap-1 text-[#DC2626]"
                        aria-label={`Rated ${item.rating} out of 5`}
                      >
                        {Array.from({length: 5}).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5"
                            fill={i < item.rating ? 'currentColor' : 'none'}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-[#F87171]">
                      On “{item.articleTitle}”
                    </p>

                    <p className="text-sm text-[#D4D4D4] leading-relaxed">
                      {item.message}
                    </p>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
