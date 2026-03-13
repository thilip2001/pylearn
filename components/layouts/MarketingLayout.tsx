import { ReactNode } from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface MarketingLayoutProps {
  children: ReactNode;
}

export function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div>
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.main>

      <footer className="border-t border-zinc-900 bg-zinc-950 py-10 text-center">
        <p className="font-mono text-sm text-emerald-400 tracking-wide flex items-center justify-center gap-1">
          <span className="text-zinc-600 select-none">&gt;&gt;&gt; </span>
          print(<span className="text-amber-300">&quot;Made with love for my cutie pie&quot;</span>)
        </p>
        <p className="font-mono text-sm text-amber-300 mt-1 flex items-center justify-center gap-1.5">
          Made with <Heart size={12} fill="currentColor" className="text-rose-400" /> for my cutie pie
        </p>
        <p className="font-mono text-sm text-zinc-500 mt-3">— Thiliban</p>
      </footer>
    </div>
  );
}
