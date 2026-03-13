import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language: string;
  output?: string;
  title?: string;
}

export function CodeBlock({ code, output, title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      className="my-6"
    >
      <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-700">
        {/* Header */}
        {title && (
          <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 text-sm text-slate-300 font-medium">
            {title}
          </div>
        )}

        {/* Code */}
        <div className="relative">
          <button
            onClick={copyToClipboard}
            className="absolute top-3 right-3 p-2 bg-slate-700 hover:bg-slate-600 rounded transition-colors z-10"
            title="Copy code"
          >
            {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
          </button>

          <pre className="p-4 overflow-x-auto text-slate-100 text-sm">
            <code>{code}</code>
          </pre>
        </div>

        {/* Output */}
        {output && (
          <>
            <div className="border-t border-slate-700 bg-slate-950 px-4 py-2 text-xs text-slate-400 font-medium">
              Output
            </div>
            <pre className="p-4 bg-slate-950 text-slate-100 text-sm overflow-x-auto">
              <code>{output}</code>
            </pre>
          </>
        )}
      </div>
    </motion.div>
  );
}
