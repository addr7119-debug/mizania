import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { FinancialProvider } from '@/lib/context/financial-context';
import { ThermalCursor } from '@/components/animations/thermal-cursor';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'MIZANIA — Your Smart Money Manager',
  description: 'Understand Your Money. Control Your Future. Premium FinTech experience with Thermal Gradients and Lumora-inspired motion design.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 antialiased selection:bg-mizania-cyan selection:text-black`}>
        <FinancialProvider>
          <ThermalCursor />
          {children}
        </FinancialProvider>
      </body>
    </html>
  );
}
