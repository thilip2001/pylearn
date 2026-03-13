'use client';

import { motion } from 'framer-motion';
import { MarketingLayout } from '@/components/layouts/MarketingLayout';
import { ExternalLink, Youtube, Monitor, BookOpen, Star } from 'lucide-react';

const TAMIL_CHANNELS = [
  {
    name: 'Vijay - Tamil Coding',
    url: 'https://www.youtube.com/@vijaycodings',
    description: 'Python tutorials explained clearly in Tamil. Great for absolute beginners.',
    tag: 'Beginner',
  },
  {
    name: 'Tamil Tutorials World',
    url: 'https://www.youtube.com/@TamilTutorialsWorld',
    description: 'Wide range of Python topics covered in Tamil with practical examples.',
    tag: 'All Levels',
  },
  {
    name: 'Zero To Mastery (Tamil)',
    url: 'https://www.youtube.com/@zerotomastery',
    description: 'Tamil explanations of core programming concepts and Python fundamentals.',
    tag: 'Beginner',
  },
];

const ENGLISH_CHANNELS = [
  {
    name: 'Corey Schafer',
    url: 'https://www.youtube.com/@coreyms',
    description: 'The gold standard for Python tutorials. Crystal clear explanations for every concept.',
    tag: 'All Levels',
  },
  {
    name: 'Tech With Tim',
    url: 'https://www.youtube.com/@TechWithTim',
    description: 'Practical Python projects and tutorials. Great for hands-on learning.',
    tag: 'Beginner',
  },
  {
    name: 'Mosh Hamedani',
    url: 'https://www.youtube.com/@programmingwithmosh',
    description: 'Structured, professional Python courses. Perfect for structured learners.',
    tag: 'Beginner',
  },
  {
    name: 'Sentdex',
    url: 'https://www.youtube.com/@sentdex',
    description: 'Advanced Python including data science, ML, and real-world projects.',
    tag: 'Intermediate',
  },
];

const PRACTICE_SITES = [
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/domains/python',
    description: 'Structured Python challenges from beginner to advanced. Great for building confidence.',
    tag: 'Practice',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com',
    description: 'Coding problems used in real interviews. Start with Easy problems using Python.',
    tag: 'Interviews',
  },
  {
    name: 'Python.org Docs',
    url: 'https://docs.python.org/3/',
    description: 'The official Python documentation. Bookmark this — it is your best reference.',
    tag: 'Reference',
  },
  {
    name: 'Real Python',
    url: 'https://realpython.com',
    description: 'High-quality Python tutorials and articles for every skill level.',
    tag: 'Tutorials',
  },
];

const TAG_COLORS: Record<string, string> = {
  Beginner:     'bg-emerald-100 text-emerald-700',
  'All Levels': 'bg-indigo-100 text-indigo-700',
  Intermediate: 'bg-amber-100 text-amber-700',
  Advanced:     'bg-rose-100 text-rose-700',
  Practice:     'bg-violet-100 text-violet-700',
  Interviews:   'bg-blue-100 text-blue-700',
  Reference:    'bg-zinc-100 text-zinc-700',
  Tutorials:    'bg-teal-100 text-teal-700',
};

interface ResourceCardProps {
  name: string;
  url: string;
  description: string;
  tag: string;
}

function ResourceCard({ name, url, description, tag }: ResourceCardProps) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.15 }}
      className="flex flex-col p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-md transition-all group"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-semibold text-zinc-900 group-hover:text-indigo-700 transition-colors text-sm leading-snug">
          {name}
        </h3>
        <ExternalLink size={13} className="text-zinc-300 group-hover:text-indigo-400 shrink-0 transition-colors mt-0.5" />
      </div>
      <p className="text-xs text-zinc-500 leading-relaxed flex-1 mb-3">{description}</p>
      <span className={`self-start text-xs font-semibold px-2.5 py-0.5 rounded-full ${TAG_COLORS[tag] ?? 'bg-zinc-100 text-zinc-600'}`}>
        {tag}
      </span>
    </motion.a>
  );
}

export default function ResourcesPage() {
  return (
    <MarketingLayout>
      {/* Hero */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-zinc-50 to-white border-b border-zinc-100">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-5">
              <BookOpen size={14} />
              Learning Resources
            </div>
            <h1 className="text-4xl font-bold text-zinc-900 mb-4">
              Curated <span className="text-indigo-600">Resources</span> for You
            </h1>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
              Hand-picked YouTube channels and practice platforms to supplement your learning. Tamil and English options included.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-16">

          {/* Tamil YouTube */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                <Youtube size={20} className="text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-zinc-900">Tamil YouTube Channels</h2>
                <p className="text-sm text-zinc-500">Learn Python in your native language</p>
              </div>
              <div className="ml-auto flex items-center gap-1 text-xs text-amber-600 font-semibold bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
                <Star size={11} fill="currentColor" />
                Recommended
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TAMIL_CHANNELS.map((ch) => (
                <ResourceCard key={ch.name} {...ch} />
              ))}
            </div>
          </motion.div>

          {/* English YouTube */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Youtube size={20} className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-zinc-900">English YouTube Channels</h2>
                <p className="text-sm text-zinc-500">World-class Python instruction</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ENGLISH_CHANNELS.map((ch) => (
                <ResourceCard key={ch.name} {...ch} />
              ))}
            </div>
          </motion.div>

          {/* Practice Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Monitor size={20} className="text-emerald-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-zinc-900">Practice Platforms</h2>
                <p className="text-sm text-zinc-500">Sharpen your skills with real problems</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRACTICE_SITES.map((site) => (
                <ResourceCard key={site.name} {...site} />
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </MarketingLayout>
  );
}
