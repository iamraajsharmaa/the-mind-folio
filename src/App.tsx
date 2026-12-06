/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Article, PageId} from './types/blog';
import {ARTICLES} from './data/articles';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './components/HomePage';
import {ArticlesPage} from './components/ArticlesPage';
import {AboutPage} from './components/AboutPage';
import {FeedbackPage} from './components/FeedbackPage';
import {ContactPage} from './components/ContactPage';
import {ArticleReaderModal} from './components/ArticleReaderModal';
import {FloatingWhatsAppButton} from './components/MotionPrimitives';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [feedbackArticleTitle, setFeedbackArticleTitle] = useState<string | undefined>(
    undefined,
  );

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleLeaveFeedbackForArticle = (articleTitle: string) => {
    setFeedbackArticleTitle(articleTitle);
    handleNavigate('feedback');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#F5F5F5]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenLatestEssay={() => setSelectedArticle(ARTICLES[0])}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{opacity: 0, y: 10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
          >
            {activePage === 'home' && (
              <HomePage
                onSelectArticle={setSelectedArticle}
                onNavigate={handleNavigate}
              />
            )}
            {activePage === 'articles' && (
              <ArticlesPage
                onSelectArticle={setSelectedArticle}
                onNavigate={handleNavigate}
              />
            )}
            {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
            {activePage === 'feedback' && (
              <FeedbackPage preselectedArticleTitle={feedbackArticleTitle} />
            )}
            {activePage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />

      <ArticleReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onLeaveFeedback={handleLeaveFeedbackForArticle}
      />

      <FloatingWhatsAppButton />
    </div>
  );
}
