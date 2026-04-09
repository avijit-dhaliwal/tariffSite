import './globals.css';
import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import { Providers } from './providers';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Global Tariffs Explorer',
  description: 'Interactive visualization of global tariffs and trade relationships',
  keywords: 'tariffs, global trade, international trade, visualization, data',
  authors: [{ name: 'Global Tariffs Explorer Team' }],
  openGraph: {
    title: 'Global Tariffs Explorer',
    description: 'Interactive visualization of global tariffs and trade relationships',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body className="antialiased font-sans bg-gray-50 min-h-screen transition-colors duration-300">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
