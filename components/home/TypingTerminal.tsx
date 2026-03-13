'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LINES = [
  { code: 'print("Hello Vijayaa")',             output: 'Hello Vijayaa'                },
  { code: 'print("Welcome to Python")',            output: 'Welcome to Python'              },
  { code: "print(\"Let's start your journey\")",  output: "Let's start your journey"       },
];

type State = 'typing' | 'output-delay' | 'next-delay' | 'done' | 'reset-delay';

interface CompletedLine {
  code: string;
  output: string;
}

export function TypingTerminal() {
  const [completed, setCompleted]     = useState<CompletedLine[]>([]);
  const [currentTyped, setCurrentTyped] = useState('');
  const [phase, setPhase]             = useState(0);
  const [animState, setAnimState]     = useState<State>('typing');

  useEffect(() => {
    if (animState === 'typing') {
      const line = LINES[phase];
      if (currentTyped.length < line.code.length) {
        const t = setTimeout(() => {
          setCurrentTyped(line.code.slice(0, currentTyped.length + 1));
        }, 48);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setAnimState('output-delay'), 300);
        return () => clearTimeout(t);
      }
    }

    if (animState === 'output-delay') {
      const t = setTimeout(() => {
        setCompleted(prev => [...prev, { code: LINES[phase].code, output: LINES[phase].output }]);
        setCurrentTyped('');
        setAnimState('next-delay');
      }, 350);
      return () => clearTimeout(t);
    }

    if (animState === 'next-delay') {
      const next = phase + 1;
      if (next >= LINES.length) {
        const t = setTimeout(() => setAnimState('done'), 500);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setPhase(next);
        setAnimState('typing');
      }, 400);
      return () => clearTimeout(t);
    }

    if (animState === 'done') {
      const t = setTimeout(() => setAnimState('reset-delay'), 3200);
      return () => clearTimeout(t);
    }

    if (animState === 'reset-delay') {
      const t = setTimeout(() => {
        setCompleted([]);
        setCurrentTyped('');
        setPhase(0);
        setAnimState('typing');
      }, 0);
      return () => clearTimeout(t);
    }
  }, [animState, currentTyped, phase]);

  const showActive = animState === 'typing' || animState === 'output-delay';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl shadow-black/40"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-5 py-3.5 bg-zinc-900 border-b border-zinc-800">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
        </div>
        <span className="text-[11px] text-zinc-500 ml-2 font-mono">python3 — 80×24</span>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] text-zinc-500 font-mono">running</span>
        </div>
      </div>

      {/* REPL content */}
      <div className="bg-zinc-950 p-6 font-mono text-sm min-h-[180px] space-y-1">
        {/* Python startup */}
        <p className="text-zinc-600 text-xs mb-3">
          Python 3.13.1 (main) — Type &quot;help()&quot; for more information.
        </p>

        {completed.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-0.5"
          >
            <div className="flex items-baseline gap-1">
              <span className="text-emerald-400 select-none">&gt;&gt;&gt;</span>
              <span className="text-zinc-100 ml-1">{line.code}</span>
            </div>
            <div className="text-amber-300 pl-8">{line.output}</div>
          </motion.div>
        ))}

        {showActive && (
          <div className="flex items-baseline gap-1">
            <span className="text-emerald-400 select-none">&gt;&gt;&gt;</span>
            <span className="text-zinc-100 ml-1">{currentTyped}</span>
            <span className="inline-block w-[2px] h-[14px] bg-zinc-200 ml-[1px] animate-pulse align-middle" />
          </div>
        )}

        {animState === 'done' && (
          <div className="flex items-baseline gap-1">
            <span className="text-emerald-400 select-none">&gt;&gt;&gt;</span>
            <span className="inline-block w-[2px] h-[14px] bg-zinc-200 ml-1 animate-pulse align-middle" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
