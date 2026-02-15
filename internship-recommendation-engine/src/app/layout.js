import "./globals.css";
import { metadata } from './metadata';
import ClientProviders from '@/components/ClientProviders';
import { Analytics } from "@vercel/analytics/next"
export { metadata };

import { ThemeProvider } from '@/components/ThemeProvider';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2c3e94" />
      </head>
      <body className="antialiased dark:bg-slate-900 bg-slate-50 transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <ClientProviders>
            {children}
          </ClientProviders>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
