import type { Metadata, Viewport } from 'next';
import { cn } from '@/src/lib/utils';
import { Providers } from '@/src/components/providers';
import '@/src/app/globals.css';
import { Toaster } from 'sonner';
import { geistMono, geistSans } from '@/src/assets/fonts';

const title = 'Next Template';
const description = 'Template moderno de Next.js para acelerar e padronizar novos projetos.';

export const metadata: Metadata = {
  title: {
    default: title,
    template: '%s | Next Template',
  },
  description: description,
  icons: [
    {
      rel: 'icon',
      url: '/favicon.ico',
    },
  ],
  openGraph: {
    title: title,
    description: description,
    type: 'website',
    locale: 'pt_BR',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: 'black',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          'min-h-screen bg-background text-foreground antialiased',
        )}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
