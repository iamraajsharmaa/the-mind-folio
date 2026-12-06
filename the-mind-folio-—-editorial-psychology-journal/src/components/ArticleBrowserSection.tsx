import React, {useMemo, useState} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {Search, X, ArrowRight, RotateCcw} from 'lucide-react';
import {Article, FilterCategory} from '../types/blog';
import {ARTICLES, CATEGORIES} from '../data/articles';
import {EditorialCoverVisual, RevealOnScroll} from './MotionPrimitives';

interface ArticleBrowserSectionProps {
  onSelectArticle: (article: Article) => void;
  showSortControl?: boolean;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

export function ArticleBrowserSection({
  onSelectArticle,
  showSortControl = false,
  sectionTitle = 'Latest Psychology Essays',
  sectionSubtitle = 'Long-form reflections on cognitive clarity, relational depth, mindfulness, and sustainable resilience.',
}: ArticleBrowserSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<'latest' | 'shortest'>('latest');

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        article.title.toLowerCase().includes(query) ||
        article.subtitle.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query)
      );
    });

    if (sortMode === 'shortest') {
      return [...matched].sort((a, b) => a.readingTimeMinutes - b.readingTimeMinutes);
    }
    return matched;
  }, [selectedCategory, searchQuery, sortMode]);

  const showLeadFeature =
    selectedCategory === 'All' && searchQuery.trim() === '' && sortMode === 'latest' && filteredArticles.length > 0;

  const leadArticle = showLeadFeature ? filteredArticles[0] : null;
  const gridArticles = showLeadFeature ? filteredArticles.slice(1) : filteredArticles;

  const handleReset = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortMode('latest');
  };

  return (
    <section id="essays-section" className="py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#F87171]">
                The Essay Archive
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F5F5F5] leading-tight">
                {sectionTitle}
              </h2>
              <p className="text-base text-[#A3A3A3] leading-relaxed">
                {sectionSubtitle}
              </p>
            </div>

            <div className="text-xs text-[#888888] font-mono tabular-nums whitespace-nowrap">
              {filteredArticles.length} {filteredArticles.length === 1 ? 'Essay' : 'Essays'} Available
            </div>
          </div>
        </RevealOnScroll>

        {/* Filter & Search Toolbar */}
        <RevealOnScroll delay={0.05}>
          <div className="py-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-5">
            {/* Interactive Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter essays by psychology topic"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`btn-tactile relative px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#DC2626] text-white border border-[#EF4444]/60 shadow-[0_0_20px_rgba(220,38,38,0.32)]'
                        : 'bg-[#121212] text-[#B8B8B8] border border-white/10 hover:border-[#7F1D1D] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search + Optional Sort */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 sm:w-72">
                <Search className="w-4 h-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search essays or topics..."
                  aria-label="Search psychology essays"
                  className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#121212] border border-white/10 focus:border-[#DC2626] text-sm text-[#F5F5F5] placeholder:text-[#6B6B6B] transition-colors outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-[#888888] hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {showSortControl && (
                <div className="inline-flex items-center p-1 rounded-lg bg-[#121212] border border-white/10 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSortMode('latest')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer active:scale-95 ${
                      sortMode === 'latest'
                        ? 'bg-[#DC2626] text-white'
                        : 'text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    Latest
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortMode('shortest')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer active:scale-95 ${
                      sortMode === 'shortest'
                        ? 'bg-[#DC2626] text-white'
                        : 'text-[#A3A3A3] hover:text-white'
                    }`}
                  >
                    Shortest Read
                  </button>
                </div>
              )}
            </div>
          </div>
        </RevealOnScroll>

        {/* Empty State */}
        {filteredArticles.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-xl bg-[#121212] border border-white/10">
            <h3 className="font-editorial text-2xl text-[#F5F5F5] mb-2">
              No essays match that filter
            </h3>
            <p className="text-sm text-[#A3A3A3] max-w-md mx-auto mb-6">
              Try clearing your search phrase or browsing all psychological themes.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Tier 1: Lead Featured Story */}
            {leadArticle && (
              <RevealOnScroll>
                <article
                  onClick={() => onSelectArticle(leadArticle)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArticle(leadArticle);
                    }
                  }}
                  className="group grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-xl overflow-hidden bg-[#121212] border border-white/10 hover:border-[#DC2626]/65 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(220,38,38,0.14)] active:scale-[0.995] cursor-pointer"
                >
                  <div className="lg:col-span-6 min-h-[260px] lg:min-h-[360px]">
                    <EditorialCoverVisual article={leadArticle} className="w-full h-full" />
                  </div>
                  <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#A3A3A3]">
                        <span className="text-[#F87171] font-medium">Lead Essay</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadArticle.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{leadArticle.readingTimeMinutes} min read</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadArticle.publishedDate}</span>
                      </div>

                      <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F5F5F5] group-hover:text-white leading-tight transition-colors">
                        {leadArticle.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
                        {leadArticle.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-sm font-medium text-[#F5F5F5] group-hover:text-[#F87171] inline-flex items-center gap-2 transition-colors">
                        <span>Read Full Essay</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </span>
                      <span className="text-xs font-mono text-[#737373]">
                        {leadArticle.issueNumber}
                      </span>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            )}

            {/* Tier 2: Editorial Article Cards Grid */}
            <AnimatePresence mode="popLayout">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {gridArticles.map((article, idx) => (
                  <motion.article
                    key={article.id}
                    layout
                    initial={{opacity: 0, y: 16}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, scale: 0.96}}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.05, 0.2),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => onSelectArticle(article)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectArticle(article);
                      }
                    }}
                    className="group flex flex-col rounded-xl overflow-hidden bg-[#121212] border border-white/10 hover:border-[#DC2626]/65 hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_12px_32px_rgba(220,38,38,0.12)] active:scale-[0.985] cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full shrink-0">
                      <EditorialCoverVisual article={article} className="w-full h-full" />
                    </div>

                    <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A9A9A]">
                          <span className="text-[#F87171] font-medium">{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{article.readingTimeMinutes} min read</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.publishedDate}</span>
                        </div>

                        <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#F5F5F5] leading-snug group-hover:text-white transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-sm text-[#B8B8B8] leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-[#E5E5E5] group-hover:text-[#F87171] transition-colors">
                        <span>Read Essay</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
