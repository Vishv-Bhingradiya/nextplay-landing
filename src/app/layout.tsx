import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NextPlay - AI Music Recommendations',
  description: 'Discover your next favorite song with AI-powered recommendations. NextPlay predicts what you want to hear, instantly.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-dark text-white">{children}</body>
    </html>
  );
}
