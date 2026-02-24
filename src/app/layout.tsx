import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'EduPlay | Learn Through Play',
  description:
    'An engaging educational gaming platform for children ages 4-12. Learn math, science, reading, and art through interactive games designed by educators.',
  robots: 'index, follow',
  openGraph: {
    title: 'EduPlay | Learn Through Play',
    description: 'Educational games for kids ages 4-12',
    url: 'https://eduplay.com',
    type: 'website',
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="font-sans bg-surface-50 antialiased">{children}</body>
    </html>
  );
}
