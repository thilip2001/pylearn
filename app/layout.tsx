import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { JotaiProvider } from '@/store/provider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'PyLearn — Learn Python From Zero',
  description: 'A beginner-friendly Python learning platform designed for students starting their programming journey.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <JotaiProvider>{children}</JotaiProvider>
      </body>
    </html>
  );
}
