import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface NavigationLesson {
  slug: string;
  title: string;
  category: string;
}

interface LessonNavigationProps {
  nextLesson?: NavigationLesson | null;
  previousLesson?: NavigationLesson | null;
  onComplete?: () => void;
}

export function LessonNavigation({ nextLesson, previousLesson, onComplete }: LessonNavigationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="my-12 pt-8 border-t border-slate-200"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Previous Lesson */}
        {previousLesson ? (
          <motion.div whileHover={{ x: -5 }} className="md:col-span-1">
            <Link
              href={`/(learning)/${previousLesson.category}/${previousLesson.slug}`}
              className="flex items-center gap-2 p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors group"
            >
              <ArrowLeft className="text-slate-600 group-hover:text-blue-600" size={20} />
              <div className="min-w-0">
                <div className="text-xs text-slate-500 uppercase">Previous</div>
                <div className="text-sm font-medium text-slate-900 truncate">
                  {previousLesson.title}
                </div>
              </div>
            </Link>
          </motion.div>
        ) : (
          <div />
        )}

        {/* Completion Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="md:col-span-1 md:justify-self-center"
        >
          <button
            onClick={onComplete}
            className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
          >
            ✓ Mark Complete
          </button>
        </motion.div>

        {/* Next Lesson */}
        {nextLesson ? (
          <motion.div whileHover={{ x: 5 }} className="md:col-span-1 md:justify-self-end">
            <Link
              href={`/(learning)/${nextLesson.category}/${nextLesson.slug}`}
              className="flex items-center gap-2 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
            >
              <div className="min-w-0 text-right">
                <div className="text-xs text-slate-500 uppercase">Next</div>
                <div className="text-sm font-medium text-slate-900 truncate">
                  {nextLesson.title}
                </div>
              </div>
              <ArrowRight className="text-blue-600 group-hover:text-blue-700" size={20} />
            </Link>
          </motion.div>
        ) : (
          <div />
        )}
      </div>
    </motion.div>
  );
}
