'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LEARNING_PATH } from '@/lib/constants';
import { LESSONS_DATA, getAdjacentLessons } from '@/lib/lessons-data';
import {
  Code2,
  Clock,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Settings2,
  FileCode,
  GitBranch,
  Braces,
  Database,
  Layers,
  Sparkles,
  Copy,
  Check,
  BookOpen,
  Construction,
} from 'lucide-react';
import { useState } from 'react';

const CATEGORY_META: Record<string, { label: string; Icon: React.ElementType; color: string }> = {
  foundations: { label: 'Foundations', Icon: GraduationCap, color: 'text-indigo-600' },
  setup: { label: 'Setup', Icon: Settings2, color: 'text-violet-600' },
  basics: { label: 'Basics', Icon: FileCode, color: 'text-blue-600' },
  'control-flow': { label: 'Control Flow', Icon: GitBranch, color: 'text-amber-600' },
  functions: { label: 'Functions', Icon: Braces, color: 'text-emerald-600' },
  'data-structures': { label: 'Data Structures', Icon: Database, color: 'text-rose-600' },
  projects: { label: 'Projects', Icon: Layers, color: 'text-orange-600' },
};

const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner: 'bg-emerald-100 text-emerald-700',
  Intermediate: 'bg-amber-100 text-amber-700',
  Advanced: 'bg-rose-100 text-rose-700',
};

function CodeBlock({ title, code, output }: { title: string; code: string; output?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-lg">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800 bg-zinc-900">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <span className="text-xs text-zinc-400 font-mono ml-1">{title}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors px-2 py-1 rounded-md hover:bg-zinc-800"
        >
          {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 text-sm text-zinc-100 font-mono overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
      {output && (
        <div className="border-t border-zinc-800 bg-zinc-900/50 px-4 py-3">
          <p className="text-xs text-zinc-500 mb-1.5 font-medium">Output</p>
          <pre className="text-sm text-emerald-400 font-mono">{output}</pre>
        </div>
      )}
    </div>
  );
}

export default function LessonPage() {
  const params = useParams();
  const category = params.category as string;
  const slug = params.slug as string;

  const key = `${category}/${slug}`;
  const lesson = LESSONS_DATA[key];

  const { prev, next } = getAdjacentLessons(category, slug);
  const catMeta = CATEGORY_META[category];

  // Check the lesson exists in LEARNING_PATH (even if no content yet)
  const categorySection = LEARNING_PATH.find((s) => s.category === category);
  const lessonMeta = categorySection?.lessons.find((l) => l.slug === slug);

  if (!lessonMeta) {
    notFound();
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* ─── Sidebar ─── */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="hidden lg:flex flex-col w-72 xl:w-80 border-r border-zinc-200 bg-zinc-50 shrink-0 sticky top-0 h-screen overflow-y-auto"
      >
        {/* Sidebar header */}
        <div className="p-5 border-b border-zinc-200">
          <Link href="/" className="flex items-center gap-2 group mb-4">
            <div className="w-7 h-7 bg-indigo-600 rounded-md flex items-center justify-center">
              <Code2 className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-zinc-900 text-sm">PyLearn</span>
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <BookOpen size={12} />
            <span>Learning Path</span>
          </div>
        </div>

        {/* Lesson tree */}
        <nav className="flex-1 p-4 space-y-5">
          {LEARNING_PATH.map((section) => {
            const meta = CATEGORY_META[section.category];
            if (!meta) return null;
            const { Icon } = meta;
            return (
              <div key={section.category}>
                <div className="flex items-center gap-2 mb-2 px-2">
                  <Icon size={13} className={meta.color} />
                  <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                    {meta.label}
                  </span>
                </div>
                <ul className="space-y-0.5">
                  {section.lessons.map((l) => {
                    const isActive = l.slug === slug && section.category === category;
                    const hasContent = !!LESSONS_DATA[`${section.category}/${l.slug}`];
                    return (
                      <li key={l.slug}>
                        <Link
                          href={`/${section.category}/${l.slug}`}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                            isActive
                              ? 'bg-indigo-600 text-white font-medium shadow-sm'
                              : 'text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900'
                          }`}
                        >
                          <span className="flex-1 truncate">{l.title}</span>
                          {!hasContent && !isActive && (
                            <span className="text-xs text-zinc-400 shrink-0">Soon</span>
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
      </motion.aside>

      {/* ─── Main Content ─── */}
      <div className="flex-1 min-w-0">
        {/* Top Nav */}
        <nav className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-md px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Link href="/" className="hover:text-zinc-900 transition-colors flex items-center gap-1">
              <Code2 size={14} className="text-indigo-600" />
              <span className="font-semibold text-zinc-800 hidden sm:inline">PyLearn</span>
            </Link>
            <ChevronRight size={14} />
            {catMeta && (
              <>
                <Link href={`/${category}/${LEARNING_PATH.find(s => s.category === category)?.lessons[0]?.slug ?? ''}`} className="hover:text-zinc-900 transition-colors">
                  {catMeta.label}
                </Link>
                <ChevronRight size={14} />
              </>
            )}
            <span className="text-zinc-900 font-medium truncate max-w-[200px]">{lessonMeta.title}</span>
          </div>
          <Button asChild size="sm" variant="outline" className="text-xs gap-1.5">
            <Link href="/roadmap">
              View Roadmap
            </Link>
          </Button>
        </nav>

        {/* Lesson content */}
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {lesson ? (
              <>
                {/* Lesson header */}
                <div className="mb-8">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DIFFICULTY_COLORS[lesson.difficulty]}`}>
                      {lesson.difficulty}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-zinc-400">
                      <Clock size={12} />
                      {lesson.estimatedTime} read
                    </span>
                    {catMeta && (
                      <span className={`flex items-center gap-1 text-xs font-medium ${catMeta.color}`}>
                        <catMeta.Icon size={12} />
                        {catMeta.label}
                      </span>
                    )}
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-3 leading-tight">
                    {lesson.title}
                  </h1>
                  <p className="text-lg text-zinc-500 leading-relaxed">{lesson.description}</p>
                </div>

                {/* Motivational callout */}
                <div className="flex items-start gap-3 p-4 bg-indigo-50 border border-indigo-200 rounded-xl mb-10">
                  <Sparkles size={16} className="text-indigo-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-indigo-800 leading-relaxed">{lesson.motivationalNote}</p>
                </div>

                {/* Section content */}
                <div className="prose-custom space-y-10">
                  {lesson.sections.map((section, i) => (
                    <section key={i}>
                      <h2 className="text-2xl font-bold text-zinc-900 mb-4 pb-2 border-b border-zinc-100">
                        {section.heading}
                      </h2>

                      {section.paragraphs.map((p, pi) => (
                        <p key={pi} className="text-zinc-600 leading-relaxed mb-4 text-base">{p}</p>
                      ))}

                      {section.subSections?.map((sub, si) => (
                        <div key={si} className="ml-0 mb-5">
                          <h3 className="text-lg font-semibold text-zinc-800 mb-2">{sub.heading}</h3>
                          {sub.paragraphs.map((p, pi) => (
                            <p key={pi} className="text-zinc-600 leading-relaxed mb-3 text-base">{p}</p>
                          ))}
                          {sub.list && (
                            <ul className="space-y-1.5 ml-4">
                              {sub.list.map((item, li) => (
                                <li key={li} className="flex items-start gap-2 text-zinc-600 text-sm">
                                  <span className="text-indigo-400 mt-1 shrink-0">›</span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}

                      {section.list && (
                        <ul className="space-y-2 my-4">
                          {section.list.map((item, li) => (
                            <li key={li} className="flex items-start gap-2.5 text-zinc-600">
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                              <span className="text-sm leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {section.code && (
                        <CodeBlock
                          title={section.code.title}
                          code={section.code.code}
                          output={section.code.output}
                        />
                      )}
                    </section>
                  ))}
                </div>

                {/* Key Takeaways */}
                <div className="mt-12 p-6 rounded-2xl bg-zinc-50 border border-zinc-200">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-7 h-7 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <BookOpen size={14} className="text-indigo-600" />
                    </div>
                    <h3 className="font-bold text-zinc-900">Key Takeaways</h3>
                  </div>
                  <ul className="space-y-2">
                    {lesson.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-emerald-500 mt-0.5 shrink-0 text-sm">✓</span>
                        <span className="text-sm text-zinc-600 leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              /* Coming Soon */
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Construction size={28} className="text-amber-600" />
                </div>
                <h1 className="text-2xl font-bold text-zinc-900 mb-3">{lessonMeta.title}</h1>
                <p className="text-zinc-500 mb-6 max-w-sm mx-auto text-sm leading-relaxed">
                  This lesson is coming soon. Check back shortly — we are writing it right now!
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-full text-amber-700 text-sm font-medium">
                  <Construction size={14} />
                  Coming Soon
                </div>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="mt-12 pt-8 border-t border-zinc-100 grid grid-cols-2 gap-4">
              {prev ? (
                <motion.div whileHover={{ x: -3 }} transition={{ duration: 0.15 }}>
                  <Link
                    href={`/${prev.category}/${prev.slug}`}
                    className="flex items-center gap-3 p-4 rounded-xl border border-zinc-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition-all group"
                  >
                    <ArrowLeft size={18} className="text-zinc-400 group-hover:text-indigo-600 transition-colors shrink-0" />
                    <div>
                      <p className="text-xs text-zinc-400 font-medium mb-0.5">Previous</p>
                      <p className="text-sm font-semibold text-zinc-800 group-hover:text-indigo-700 transition-colors leading-snug">
                        {prev.title}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ) : (
                <div />
              )}

              {next ? (
                <motion.div whileHover={{ x: 3 }} transition={{ duration: 0.15 }}>
                  <Link
                    href={`/${next.category}/${next.slug}`}
                    className="flex items-center gap-3 p-4 rounded-xl border border-zinc-200 hover:border-indigo-300 hover:bg-indigo-50/50 transition-all group text-right ml-auto w-full justify-end"
                  >
                    <div>
                      <p className="text-xs text-zinc-400 font-medium mb-0.5">Next</p>
                      <p className="text-sm font-semibold text-zinc-800 group-hover:text-indigo-700 transition-colors leading-snug">
                        {next.title}
                      </p>
                    </div>
                    <ArrowRight size={18} className="text-zinc-400 group-hover:text-indigo-600 transition-colors shrink-0" />
                  </Link>
                </motion.div>
              ) : (
                <div />
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
