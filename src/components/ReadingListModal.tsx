import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, FileText } from 'lucide-react';
import { SAMPLE_BOOKS, SAMPLE_ARTICLES, ReadingItem } from '../data/readingList';

interface ReadingListModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReadingListModal: React.FC<ReadingListModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'books' | 'articles'>('books');
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Focus the close button or modal when opened
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-labelledby="reading-list-title"
      >
        <motion.div
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-2xl md:rounded-3xl max-w-4xl w-full max-h-[90vh] md:max-h-[85vh] flex flex-col shadow-2xl overflow-hidden border border-gray-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Area */}
          <div className="p-5 sm:p-6 md:p-8 bg-gray-900 text-white border-b border-gray-800 shrink-0 relative">
            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white/80 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pr-10">
              <div className="text-[11px] sm:text-xs font-bold tracking-widest text-[#62C64B] uppercase mb-1">
                SAMPLE READING LIBRARY
              </div>
              <h2 id="reading-list-title" className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-white mb-2">
                예시 리딩 리스트
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
                아래는 본 과정에서 활용할 수 있는 예시 리스트입니다. 실제 수업에서는 학생의 연령, 영어 수준과 관심 분야에 맞춰 원서 및 글을 선별합니다.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2 mt-5 border-b border-gray-800 pb-0" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'books'}
                onClick={() => setActiveTab('books')}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition-colors border-b-2 -mb-[1px] ${
                  activeTab === 'books'
                    ? 'bg-white/10 text-[#62C64B] border-[#62C64B]'
                    : 'text-gray-400 hover:text-gray-200 border-transparent hover:bg-white/5'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>도서 10권</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'articles'}
                onClick={() => setActiveTab('articles')}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition-colors border-b-2 -mb-[1px] ${
                  activeTab === 'articles'
                    ? 'bg-white/10 text-[#62C64B] border-[#62C64B]'
                    : 'text-gray-400 hover:text-gray-200 border-transparent hover:bg-white/5'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>아티클, 에세이 16편</span>
              </button>
            </div>
          </div>

          {/* Scrollable List Body */}
          <div className="p-5 sm:p-6 md:p-8 overflow-y-auto flex-1 bg-gray-50/50 space-y-6">
            {activeTab === 'articles' && (
              <div className="text-xs text-gray-500 font-medium pb-1 border-b border-gray-200/60">
                아티클, 에세이, 연설문, 연구 및 기관 자료
              </div>
            )}

            {/* Grid of Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
              {(activeTab === 'books' ? SAMPLE_BOOKS : SAMPLE_ARTICLES).map((item: ReadingItem) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/80 rounded-xl p-4 shadow-2xs hover:border-brand/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.author}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-gray-100">
                    <span className="inline-block text-[11px] sm:text-xs font-medium text-brand-dark bg-brand-light border border-brand/20 px-2.5 py-0.5 rounded-md">
                      {item.theme}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Qualification Footer */}
            <div className="bg-brand-light border border-brand/20 rounded-xl p-4 text-xs sm:text-sm text-gray-700 leading-relaxed mt-6">
              모든 학생이 위 자료를 전부 읽는 것은 아닙니다. 비교적 쉬운 서사 중심 자료부터 고전, 과학, 역사, 사회와 윤리 자료까지 폭넓게 준비하고, 학생별 수준과 관심 분야에 맞는 조합을 선정합니다. 긴 글은 필요한 경우 일부를 발췌하거나 배경 자료와 함께 제공합니다.
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ReadingListModal;
