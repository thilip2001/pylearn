'use client';

import { motion } from 'framer-motion';
import { MarketingLayout } from '@/components/layouts/MarketingLayout';
import Link from 'next/link';
import { LEARNING_PATH } from '@/lib/constants';
import {
  ArrowRight,
  GraduationCap,
  Settings2,
  FileCode,
  GitBranch,
  Braces,
  Database,
  Layers,
} from 'lucide-react';

const WEEK_STYLES = [
  { border: 'border-indigo-200', header: 'bg-indigo-600', dot: 'bg-indigo-500' },
  { border: 'border-violet-200', header: 'bg-violet-600', dot: 'bg-violet-500' },
  { border: 'border-amber-200',  header: 'bg-amber-600',  dot: 'bg-amber-500'  },
  { border: 'border-emerald-200',header: 'bg-emerald-600',dot: 'bg-emerald-500' },
];

const CAT_ICONS: Record<string, React.ElementType> = {
  foundations:       GraduationCap,
  setup:             Settings2,
  basics:            FileCode,
  'control-flow':    GitBranch,
  functions:         Braces,
  'data-structures': Database,
  projects:          Layers,
};

const CAT_LABELS: Record<string, string> = {
  foundations:       'Foundations',
  setup:             'Environment Setup',
  basics:            'Python Basics',
  'control-flow':    'Control Flow',
  functions:         'Functions',
  'data-structures': 'Data Structures',
  projects:          'Projects',
};

export default function RoadmapPage() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-50 to-white border-b border-zinc-100">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-5">
              <Layers size={14} />
              30-Day Roadmap
            </div>
            <h1 className="text-4xl font-bold text-zinc-900 mb-4">
              Your <span className="text-indigo-600">Structured</span> Learning Path
            </h1>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
              Every lesson, every concept, laid out in perfect order. Follow this path and you will go from zero to building real Python projects in 30 days.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-10">
          {LEARNING_PATH.map((section, sIdx) => {
            const style = WEEK_STYLES[sIdx % WEEK_STYLES.length];
            const Icon = CAT_ICONS[section.category] ?? Layers;
            return (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: sIdx * 0.05 }}
                viewport={{ once: true }}
                className={`rounded-2xl border ${style.border} overflow-hidden shadow-sm`}
              >
                {/* Card header */}
                <div className={`${style.header} px-6 py-4 flex items-center gap-3`}>
                  <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white/70 text-xs font-medium uppercase tracking-wider">Module {sIdx + 1}</p>
                    <h2 className="text-white font-bold text-lg leading-tight">
                      {CAT_LABELS[section.category] ?? section.category}
                    </h2>
                  </div>
                  <span className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 text-white">
                    {section.lessons.length} lessons
                  </span>
                </div>

                {/* Lessons grid */}
                <div className="p-5 bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {section.lessons.map((lesson, lIdx) => (
                      <motion.div
                        key={lesson.slug}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.15 }}
                      >
                        <Link
                          href={`/${section.category}/${lesson.slug}`}
                          className="flex items-center gap-3 p-3.5 rounded-xl border border-zinc-100 hover:border-zinc-300 bg-zinc-50 hover:bg-white transition-all group"
                        >
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 ${style.dot}`}>
                            {lIdx + 1}
                          </div>
                          <span className="text-sm font-medium text-zinc-700 group-hover:text-zinc-900 flex-1 transition-colors leading-snug">
                            {lesson.title}
                          </span>
                          <ArrowRight size={14} className="text-zinc-300 group-hover:text-zinc-500 shrink-0 transition-colors" />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-indigo-600 to-violet-600">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">Ready to start?</h2>
            <p className="text-indigo-100 mb-8">
              Begin with the first lesson and follow the path. Each lesson builds on the last.
            </p>
            <Link
              href="/foundations/what-is-computer-science"
              className="inline-flex items-center gap-2 bg-white text-indigo-700 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
            >
              Start Lesson 1
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </MarketingLayout>
  );
}
