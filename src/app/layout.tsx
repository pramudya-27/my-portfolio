import type { Metadata } from 'next';
import './globals.css';
import { inter } from './providers/fonts';
import { Providers } from './providers/providers';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://daimyo713-portfolio.example.com'),
  title: {
    default: 'Daimyo713 Portfolio',
    template: '%s | Daimyo713 Portfolio'
  },
  description: 'Empower Ideas. Automate. Deploy with Confidence.',
  openGraph: {
    title: 'Daimyo713 Portfolio',
    description: 'Empower Ideas. Automate. Deploy with Confidence.',
    type: 'website',
    url: 'https://daimyo713-portfolio.example.com'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daimyo713 Portfolio',
    description: 'Empower Ideas. Automate. Deploy with Confidence.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen gradient-bg`}> 
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-24 pb-16">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
