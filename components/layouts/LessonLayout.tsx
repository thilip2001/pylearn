import { ReactNode } from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { LessonSidebar } from '@/components/navigation/LessonSidebar';
import { motion } from 'framer-motion';

interface LessonLayoutProps {
  children: ReactNode;
  category?: string;
  slug?: string;
  showSidebar?: boolean;
}

export function LessonLayout({
  children,
  category,
  slug,
  showSidebar = true,
}: LessonLayoutProps) {
  return (
    <div className="flex">
      {showSidebar && <LessonSidebar currentCategory={category} currentSlug={slug} />}
      <main className="flex-1">
        <Navbar />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
