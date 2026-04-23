import type { Metadata } from 'next';
import { Noto_Sans_JP, Noto_Serif_JP, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const notoSans = Noto_Sans_JP({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

const notoSerif = Noto_Serif_JP({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '600', '900'],
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'fax-data-extractor | FAXを、CSVに。',
  description:
    '届いたFAX・紙・PDFをAIがデータ化して、CSVやGoogle Sheetsに自動で流し込む受発注自動化ツール。製造・商社・建設業の受発注処理を月60〜140時間削減。',
  openGraph: {
    title: 'fax-data-extractor',
    description: 'FAXを、CSVに。',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ja"
      className={`${notoSans.variable} ${notoSerif.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
