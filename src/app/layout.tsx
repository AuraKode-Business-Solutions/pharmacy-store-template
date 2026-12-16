import type { Metadata } from 'next';
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { LenisProvider } from '@/components/layout/LenisProvider';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CommandSearchModal } from '@/components/modals/CommandSearchModal';
import { RxUploadModal } from '@/components/modals/RxUploadModal';
import { BagDrawer } from '@/components/modals/BagDrawer';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aether Apothecary — Clinical Digital Pharmacy & Wellness',
  description:
    'Calm clinical editorial pharmacy engineered for peace of mind. Licensed pharmacist Rx review, verified generic bio-equivalents, and 2-hour cold-chain dispatch.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#F8F9F8] text-[#0E171A] antialiased selection:bg-[#0B6E63]/15 selection:text-[#0B6E63]">
        <LenisProvider>
          <Header />
          {children}
          <Footer />
          <CommandSearchModal />
          <RxUploadModal />
          <BagDrawer />
        </LenisProvider>
      </body>
    </html>
  );
}
