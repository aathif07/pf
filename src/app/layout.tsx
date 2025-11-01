import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Infinite Hero Demo',
  description: 'A demo of the InfiniteHero component',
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