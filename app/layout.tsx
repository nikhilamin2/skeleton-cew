import type { Metadata } from 'next';
import { Outfit, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Skeleton Dance Crew | Beyond Your Imagination — India's Got Talent Semi-Finalists",
  description:
    "Official website of Skeleton Dance Crew — India's Got Talent Semi-Finalists. Futuristic Tron Dance, programmable LED shows, Robotic illusions, and luxury live stage entertainment.",
  openGraph: {
    title: "Skeleton Dance Crew | Beyond Your Imagination",
    description:
      "India's Got Talent Semi-Finalists. We Don't Just Dance. We Create Experiences. Book futuristic Tron Dance, LED, and Robotic stage productions.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Skeleton Dance Crew | Beyond Your Imagination",
    description:
      "India's Got Talent Semi-Finalists. Futuristic Tron Dance, LED performances, and bespoke stage productions.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="font-sans-body bg-[#040406] text-slate-100 selection:bg-[#00d4ff]/30 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
