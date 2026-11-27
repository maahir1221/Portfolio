import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import { PORTFOLIO_CONFIG } from '@/data/portfolio';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: PORTFOLIO_CONFIG.brand.roleTitle,
  description: PORTFOLIO_CONFIG.brand.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${dmSans.variable} ${plusJakarta.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body className="liquid-glass-backdrop min-h-screen antialiased">{children}</body>
    </html>
  );
}
