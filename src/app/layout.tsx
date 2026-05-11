import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/providers/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'DRIVE IN STYLE - Luxury Automotive Customization',
  description: 'Premium automotive customization experience. Transform your ride with bespoke modifications from Jamshedpur\'s most innovative team.',
  keywords: ['luxury cars', 'customization', 'automotive', 'modifications', 'Jamshedpur'],
  authors: [{ name: 'DRIVE IN STYLE' }],
  creator: 'DRIVE IN STYLE',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://driveinsstyle.com',
    title: 'DRIVE IN STYLE - Luxury Automotive Customization',
    description: 'Premium automotive customization experience',
    siteName: 'DRIVE IN STYLE',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} bg-luxury-dark text-luxury-accent-white overflow-x-hidden`}
      >
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
