'use client';

import { motion, useInView, type Variants } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MarketingLayout } from '@/components/layouts/MarketingLayout';
import { TypingTerminal } from '@/components/home/TypingTerminal';
import { GalaxyBackground } from '@/components/home/GalaxyBackground';
import {
  ArrowRight,
  Code2,
  Terminal,
  Layers,
  CheckCircle2,
  Clock,
  Map,
  Sparkles,
  GraduationCap,
  FileCode,
  GitBranch,
  Braces,
  Heart,
  Brain,
  Globe,
  Rocket,
  ChevronRight,
  Star,
  Zap,
  BookOpen,
  ArrowUp,
  Hand,
} from 'lucide-react';

// ─── Animation variants ───────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const stagger: Variants = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

// ─── Data ────────────────────────────────────────────────────────────────────

const whyPython = [
  {
    icon: BookOpen,
    title: 'Easy to Learn',
    body: 'Python reads almost like plain English. If you can write a sentence, you can write Python code.',
    color: 'text-indigo-300',
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-400/30',
    glow: 'hover:shadow-indigo-500/10',
  },
  {
    icon: Brain,
    title: 'Powers Artificial Intelligence',
    body: 'ChatGPT, image recognition, self-driving cars — all built with Python. You are learning the language of the future.',
    color: 'text-violet-300',
    bg: 'bg-violet-500/20',
    border: 'border-violet-400/30',
    glow: 'hover:shadow-violet-500/10',
  },
  {
    icon: Globe,
    title: 'Used by Google, Netflix & Instagram',
    body: 'The biggest tech companies in the world run Python in production every single day.',
    color: 'text-amber-300',
    bg: 'bg-amber-500/20',
    border: 'border-amber-400/30',
    glow: 'hover:shadow-amber-500/10',
  },
  {
    icon: GraduationCap,
    title: 'Perfect for Beginners',
    body: 'Python was designed to be readable and simple. It is the #1 recommended language for first-year CS students.',
    color: 'text-emerald-300',
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-400/30',
    glow: 'hover:shadow-emerald-500/10',
  },
];

const weeks = [
  { week: 'Week 1', title: 'Setup & Foundations', icon: GraduationCap, color: 'border-indigo-400/30 bg-indigo-500/10 backdrop-blur-md', iconColor: 'text-indigo-300' },
  { week: 'Week 2', title: 'Python Basics',        icon: FileCode,      color: 'border-violet-400/30 bg-violet-500/10 backdrop-blur-md', iconColor: 'text-violet-300' },
  { week: 'Week 3', title: 'Control Flow & Logic', icon: GitBranch,     color: 'border-amber-400/30 bg-amber-500/10 backdrop-blur-md',   iconColor: 'text-amber-300'  },
  { week: 'Week 4', title: 'Functions & Projects', icon: Layers,        color: 'border-emerald-400/30 bg-emerald-500/10 backdrop-blur-md', iconColor: 'text-emerald-300' },
];

const projects = [
  { title: 'Calculator',           body: 'Build a fully working calculator using math operations and functions.', icon: Terminal, tag: 'Basics'       },
  { title: 'Number Guessing Game', body: 'A fun game where the computer picks a number and you guess it.',        icon: Braces,   tag: 'Control Flow' },
  { title: 'Password Generator',   body: 'Generate strong random passwords using Python string methods.',         icon: Code2,    tag: 'Strings'      },
  { title: 'TODO CLI App',          body: 'A command-line app to manage your tasks using lists and files.',        icon: Layers,   tag: 'Projects'     },
];

const replLines = [
  { type: 'input',  text: 'name = "Vijayaa"'              },
  { type: 'input',  text: 'print("Welcome", name)'        },
  { type: 'output', text: 'Welcome Vijayaa'               },
  { type: 'input',  text: 'print("You are a developer!")' },
  { type: 'output', text: 'You are a developer!'          },
];

// ─── Hero ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-screen flex flex-col justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <motion.div initial="hidden" animate="show" variants={stagger}>
            {/* Greeting badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 text-white/90 rounded-full text-sm font-medium backdrop-blur-sm">
                <Hand size={13} className="text-rose-400" />
                Hi Vijayaa &nbsp;·&nbsp; I built this little place just for you.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.08] tracking-tight text-white mb-5"
            >
              Learn Python{' '}
              <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
                From Zero
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p variants={fadeUp} className="text-lg text-zinc-400 leading-relaxed mb-8 max-w-xl">
              A structured beginner-friendly platform to help you start your programming journey with clear explanations, practical examples, and real projects.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 mb-10">
              <Button
                asChild
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-900 gap-2 px-7 h-12 text-base font-semibold"
              >
                <Link href="/foundations/what-is-computer-science">
                  Start Learning
                  <ArrowRight size={16} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/20 text-white bg-white/5 hover:bg-white/10 gap-2 px-7 h-12 text-base"
              >
                <Link href="/roadmap">
                  <Map size={16} />
                  View 30-Day Roadmap
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-5">
              {[
                { icon: CheckCircle2, text: '30 structured lessons' },
                { icon: Clock,        text: '30-day roadmap'        },
                { icon: Code2,        text: '4 beginner projects'   },
              ].map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-1.5 text-sm text-zinc-400">
                  <Icon size={14} className="text-indigo-400" />
                  {text}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: typing terminal (desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <TypingTerminal />
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-zinc-600 font-mono">
              <ArrowUp size={11} className="text-zinc-500" />
              This is what Python looks like. Simple, right?
            </p>
          </motion.div>
        </div>

        {/* Mobile terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="lg:hidden mt-12"
        >
          <TypingTerminal />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[11px] text-zinc-600 font-mono tracking-widest uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-linear-to-b from-zinc-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}

// ─── Personal Message ─────────────────────────────────────────────────────────

function PersonalMessageSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <motion.div
        initial="hidden"
        animate={inView ? 'show' : 'hidden'}
        variants={stagger}
        className="max-w-2xl mx-auto"
      >
        <motion.div variants={fadeUp} className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-500/20 border border-rose-400/30 text-rose-300 rounded-full text-sm font-medium backdrop-blur-sm">
            <Heart size={13} fill="currentColor" />
            A Small Message For You
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="relative p-8 rounded-2xl border border-rose-400/20 bg-white/5 backdrop-blur-xl shadow-2xl shadow-rose-950/30"
        >
          {/* Subtle rose glow inside */}
          <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-rose-500/5 to-pink-500/5 pointer-events-none" />
          <span className="absolute top-3 left-5 text-8xl text-rose-400/20 font-serif leading-none select-none pointer-events-none">
            &ldquo;
          </span>
          <div className="relative z-10 space-y-3 text-zinc-300 leading-relaxed pl-4">
            <p className="font-semibold text-white text-lg">Hi Vijayaa,</p>
            <p>Every great developer started with their first line of code.</p>
            <p>Today, that journey begins for you.</p>
            <p>
              I built this small platform so you can learn Python step by step — without confusion,
              without pressure, and without feeling lost.
            </p>
            <p>I already believe you will build amazing things.</p>
            <p className="pt-3 font-semibold text-rose-400 font-mono text-base flex items-center gap-2">— Thiliban <Heart size={14} fill="currentColor" /></p>
          </div>
          <Star size={14} className="absolute top-5 right-6 text-rose-400/50" fill="currentColor" />
          <Star size={10} className="absolute bottom-6 right-10 text-rose-400/30" fill="currentColor" />
          <Star size={8}  className="absolute top-12 right-16 text-pink-400/30" fill="currentColor" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Why Python ───────────────────────────────────────────────────────────────

function WhyPythonSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-y border-white/5" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" animate={inView ? 'show' : 'hidden'} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
              <Rocket size={13} />
              Why Python?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Why Learn Python?</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              You chose the right language. Here is why Python is the best first programming language.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyPython.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`p-6 rounded-2xl border ${f.border} bg-white/5 backdrop-blur-md shadow-xl hover:bg-white/8 hover:shadow-2xl ${f.glow} transition-all cursor-default`}
              >
                <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <f.icon size={22} className={f.color} />
                </div>
                <h3 className="font-bold text-white mb-2 leading-snug">{f.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Interactive Terminal ──────────────────────────────────────────────────────

function InteractiveTerminalSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          variants={stagger}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Copy */}
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 rounded-full text-xs font-semibold mb-4 backdrop-blur-sm">
              <Terminal size={11} />
              See it in action
            </span>
            <h2 className="text-3xl font-bold text-white mb-4">Python is Just This Simple</h2>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Your first Python program will be two lines. That is it. No complicated setup, no confusing syntax —
              just you and the computer talking.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'Variables store your information',
                'Functions do things with that information',
                'You can build anything from there',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
            <Button asChild className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2">
              <Link href="/foundations/what-is-computer-science">
                Start Writing Code
                <ChevronRight size={15} />
              </Link>
            </Button>
          </motion.div>

          {/* Terminal visual */}
          <motion.div variants={fadeUp}>
            <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
              <div className="flex items-center gap-2 px-5 py-3.5 bg-zinc-900 border-b border-zinc-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[11px] text-zinc-500 ml-2 font-mono">python3 — interactive</span>
              </div>
              <div className="bg-zinc-950 p-6 font-mono text-sm space-y-1.5">
                <p className="text-zinc-600 text-xs mb-4">Python 3.13.1 — type help() for more info.</p>
                {replLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.2, duration: 0.35 }}
                  >
                    {line.type === 'input' ? (
                      <div className="flex gap-2">
                        <span className="text-emerald-400 select-none">&gt;&gt;&gt;</span>
                        <span className="text-zinc-100">{line.text}</span>
                      </div>
                    ) : (
                      <div className="text-amber-300 pl-8">{line.text}</div>
                    )}
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.8 }}
                  className="flex gap-2 pt-1"
                >
                  <span className="text-emerald-400 select-none">&gt;&gt;&gt;</span>
                  <span className="inline-block w-0.5 h-3.5 bg-zinc-200 animate-pulse mt-0.5" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Roadmap Preview ──────────────────────────────────────────────────────────

function RoadmapPreviewSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial="hidden" animate={inView ? 'show' : 'hidden'} variants={stagger}>
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/20 border border-violet-400/30 text-violet-300 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
              <Map size={13} />
              30-Day Plan
            </span>
            <h2 className="text-3xl font-bold text-white mb-3">Your Structured Learning Path</h2>
            <p className="text-zinc-400 mb-12 max-w-xl mx-auto">
              A proven approach to go from complete beginner to building your first Python projects.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {weeks.map((w) => (
              <motion.div
                key={w.week}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`p-5 rounded-xl border ${w.color} text-left`}
              >
                <w.icon size={22} className={`${w.iconColor} mb-3`} />
                <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1">{w.week}</p>
                <h3 className="font-bold text-zinc-200 text-sm">{w.title}</h3>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp}>
            <Button asChild variant="outline" className="border-white/20 text-white bg-white/5 hover:bg-white/10 gap-2">
              <Link href="/roadmap">
                See Full 30-Day Roadmap
                <ArrowRight size={15} />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" animate={inView ? 'show' : 'hidden'} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 border border-amber-400/30 text-amber-300 rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
              <Zap size={13} />
              Real Projects
            </span>
            <h2 className="text-3xl font-bold text-white mb-3">Build Real Projects</h2>
            <p className="text-zinc-400 max-w-xl mx-auto">
              Don&apos;t just read theory — build actual programs you can show off.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                whileHover={{ y: -3, transition: { duration: 0.18 } }}
              >
                <Card className="border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/8 hover:border-white/20 hover:shadow-xl transition-all h-full">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                        <p.icon size={20} className="text-zinc-300" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <h3 className="font-semibold text-white">{p.title}</h3>
                          <span className="text-xs px-2 py-0.5 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 rounded-full font-medium">
                            {p.tag}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-400 leading-relaxed">{p.body}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────────────

function CtaSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55 }}
        className="max-w-2xl mx-auto"
      >
        <div className="relative overflow-hidden p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-indigo-400/30 text-white text-center shadow-2xl shadow-indigo-950/50">
          {/* Inner glow */}
          <div className="absolute inset-0 bg-linear-to-br from-indigo-600/30 via-violet-600/20 to-pink-600/10 rounded-3xl pointer-events-none" />
          <div
            className="absolute inset-0 opacity-30"
            style={{ background: 'radial-gradient(ellipse at top, #818cf8, transparent 60%)' }}
          />
          <div className="relative z-10">
            <Sparkles size={32} className="mx-auto mb-5 opacity-80" />
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Ready to start your journey?</h2>
            <p className="text-indigo-200 mb-8 text-sm leading-relaxed max-w-sm mx-auto">
              Start with the foundations and work your way up — one lesson at a time. No experience needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-indigo-700 hover:bg-indigo-50 gap-2 font-semibold shadow-none h-12"
              >
                <Link href="/foundations/what-is-computer-science">
                  Begin Lesson 1
                  <ArrowRight size={16} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 text-white bg-white/10 hover:bg-white/20 gap-2 h-12"
              >
                <Link href="/roadmap">
                  <Map size={16} />
                  View Roadmap
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <MarketingLayout>
      {/* ── Global glass background ── */}
      <div className="fixed inset-0 -z-10 bg-slate-950">
        <GalaxyBackground />
      </div>
      {/* Ambient colour blobs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] left-[8%]   w-150 h-150 bg-indigo-600/12 rounded-full blur-[140px]" />
        <div className="absolute top-[55%] right-[6%]  w-125 h-125 bg-violet-600/12 rounded-full blur-[120px]" />
        <div className="absolute top-[38%] left-[42%]  w-100 h-100 bg-rose-600/8   rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] left-[25%] w-87.5 h-87.5 bg-emerald-600/8 rounded-full blur-[90px]" />
      </div>

      <HeroSection />
      <PersonalMessageSection />
      <WhyPythonSection />
      <InteractiveTerminalSection />
      <RoadmapPreviewSection />
      <ProjectsSection />
      <CtaSection />
    </MarketingLayout>
  );
}
