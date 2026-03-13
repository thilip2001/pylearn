'use client';

import { motion } from 'framer-motion';
import { Code2, Map, BookOpen, Info, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-indigo-700 transition-colors">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-zinc-900 tracking-tight">PyLearn</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/roadmap"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-md transition-all"
            >
              <Map size={15} />
              Roadmap
            </Link>
            <Link
              href="/resources"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-md transition-all"
            >
              <BookOpen size={15} />
              Resources
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 rounded-md transition-all"
            >
              <Info size={15} />
              About
            </Link>
          </div>

          {/* CTA Button */}
          <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white gap-1.5 shadow-sm">
            <Link href="/foundations/what-is-computer-science">
              Start Learning
              <ArrowRight size={14} />
            </Link>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
