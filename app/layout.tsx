import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TechSpace AI - Autonomous News Curator',
  description: 'AI-powered technology and space news curator for YouTube Shorts',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
