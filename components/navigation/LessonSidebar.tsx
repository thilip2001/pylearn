import { motion } from 'framer-motion';
import { LESSON_CATEGORIES, LEARNING_PATH } from '@/lib/constants';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LessonSidebarProps {
  currentCategory?: string;
  currentSlug?: string;
  isOpen?: boolean;
}

export function LessonSidebar({
  currentCategory,
  currentSlug,
  isOpen = true,
}: LessonSidebarProps) {
  if (!isOpen) return null;

  return (
    <motion.aside
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="w-64 border-r border-slate-200 bg-slate-50 overflow-y-auto h-screen sticky top-0"
    >
      <div className="p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-8">Learning Path</h2>

        {/* Categories */}
        <div className="space-y-8">
          {LEARNING_PATH.map((section) => (
            <div key={section.category}>
              <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wider">
                {LESSON_CATEGORIES[section.category as keyof typeof LESSON_CATEGORIES]?.label}
              </h3>

              {/* Lessons in category */}
              <ul className="space-y-1">
                {section.lessons.map((lesson) => {
                  const isActive =
                    currentCategory === section.category &&
                    currentSlug === lesson.slug;

                  return (
                    <li key={lesson.slug}>
                      <Link
                        href={`/(learning)/${section.category}/${lesson.slug}`}
                        className={cn(
                          'block px-3 py-2 rounded-lg text-sm transition-all',
                          isActive
                            ? 'bg-blue-600 text-white font-medium'
                            : 'text-slate-700 hover:bg-slate-200'
                        )}
                      >
                        {lesson.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.aside>
  );
}
