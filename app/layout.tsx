import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Veo 3 ? Prompt-to-Video Demo',
  description: 'Explore cinematic video generation concepts with a sleek demo UI.',
  metadataBase: new URL('https://agentic-e31902a4.vercel.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-black text-white antialiased">{children}</body>
    </html>
  );
}
