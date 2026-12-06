import React from 'react';
import {motion} from 'motion/react';
import {MessageSquare} from 'lucide-react';
import {Article, PageId} from '../types/blog';
import {ArticleBrowserSection} from './ArticleBrowserSection';
import {RevealOnScroll} from './MotionPrimitives';

interface ArticlesPageProps {
  onSelectArticle: (article: Article) => void;
  onNavigate: (page: PageId) => void;
}

export function ArticlesPage({onSelectArticle, onNavigate}: ArticlesPageProps) {
  return (
    <div>
      <section className="pt-14 sm:pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-3xl space-y-4"
          >
            <p className="text-xs uppercase tracking-widest text-[#F87171]">
              Complete Archive
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#F5F5F5] leading-tight">
              Psychology Essays & Field Notes
            </h1>
            <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed">
              Browse essays by cognitive theme, search for a specific question, or
              sort by reading length when you only have five quiet minutes.
            </p>
          </motion.div>
        </div>
      </section>

      <ArticleBrowserSection
        onSelectArticle={onSelectArticle}
        showSortControl={true}
        sectionTitle="All Published Essays"
        sectionSubtitle="Select any essay below to open the distraction-free reading canvas."
      />

      <section className="py-14 border-t border-white/10 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-7 sm:p-9 rounded-xl bg-[#121212] border border-white/10">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-editorial text-2xl font-semibold text-[#F5F5F5]">
                  Have a psychological question you would like explored?
                </h2>
                <p className="text-sm text-[#A3A3A3] leading-relaxed">
                  Share a reflection or suggest a future topic in our reader feedback journal.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('feedback')}
                className="btn-tactile inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#DC2626] hover:bg-[#EF4444] text-white text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Share Feedback</span>
              </button>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
