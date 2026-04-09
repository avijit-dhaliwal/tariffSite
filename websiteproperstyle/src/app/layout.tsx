import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Finn Consulting | Health Insurance Solutions',
  description: 'Finn Consulting provides comprehensive health insurance solutions for families, individuals, and businesses. Led by CEO Amrit Dhaliwal.',
  keywords: 'health insurance, health coverage, medical insurance, family health plans, insurance consulting, Finn Consulting, Amrit Dhaliwal',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="antialiased font-sans bg-gray-50">
        {children}
      </body>
    </html>
  );
} 