import { motion } from 'framer-motion';
import { AlertCircle, Lightbulb } from 'lucide-react';

interface ExerciseProps {
  title: string;
  description: string;
  difficulty: 'basic' | 'challenge';
  solution?: string;
}

export function Exercise({ title, description, difficulty, solution }: ExerciseProps) {
  const isDifficulty = difficulty === 'challenge';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      className={`my-6 p-6 rounded-lg border-l-4 ${
        isDifficulty
          ? 'bg-orange-50 border-orange-500'
          : 'bg-blue-50 border-blue-500'
      }`}
    >
      <div className="flex gap-3 items-start">
        <div className="mt-0.5 shrink-0">
          {isDifficulty ? (
            <AlertCircle className="text-orange-600" size={24} />
          ) : (
            <Lightbulb className="text-blue-600" size={24} />
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-slate-900">{title}</h3>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
              isDifficulty
                ? 'bg-orange-200 text-orange-900'
                : 'bg-blue-200 text-blue-900'
            }`}>
              {difficulty === 'challenge' ? 'Challenge' : 'Try It!'}
            </span>
          </div>

          <p className="text-slate-700 mb-3">{description}</p>

          {solution && (
            <details className="cursor-pointer">
              <summary className="font-medium text-slate-700 hover:text-slate-900 transition-colors">
                💡 Hint / Solution
              </summary>
              <pre className="mt-3 p-3 bg-white rounded border border-slate-200 text-sm overflow-x-auto">
                <code>{solution}</code>
              </pre>
            </details>
          )}
        </div>
      </div>
    </motion.div>
  );
}
