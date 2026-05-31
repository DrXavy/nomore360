import './globals.css';
import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'NoMore360 | Weight No More Client Portal',
  description: 'Personalized nutrition, weight loss, habit support and lifestyle coaching for adults 40+.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
