import { motion } from 'framer-motion';
import { CheckCircle2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LessonHeaderProps {
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number;
}

export function LessonHeader({
  title,
  description,
  difficulty,
  estimatedTime,
}: LessonHeaderProps) {
  const difficultyColor = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">{title}</h1>
          <p className="text-lg text-slate-600">{description}</p>
        </div>
      </div>

      {/* Meta Info */}
      <div className="flex flex-wrap gap-4 items-center">
        <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${difficultyColor[difficulty]}`}>
          {difficulty}
        </span>
        <div className="flex items-center gap-2 text-slate-600">
          <Zap size={18} className="text-orange-500" />
          <span>{estimatedTime} min read</span>
        </div>
      </div>

      {/* Motivation Message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded"
      >
        <p className="text-blue-900 font-medium flex items-start gap-2">
          <Zap className="text-blue-600 mt-0.5 shrink-0" size={20} />
          <span>You&apos;re doing great! Let&apos;s learn this concept together.</span>
        </p>
      </motion.div>
    </motion.div>
  );
}
