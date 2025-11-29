import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent } from '@/components/ui/sidebar';
import { MainNav } from '@/components/main-nav';
import { Header } from '@/components/header';
import Link from 'next/link';
import { BottomNav } from '@/components/bottom-nav';

export const metadata: Metadata = {
  title: 'Helper-E',
  description: 'Your personal learning assistant for language and currency.',
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning>
        <SidebarProvider>
          <div className="relative flex min-h-screen w-full flex-col">
            <Sidebar>
              <SidebarHeader>
                <Link href="/" className="w-full">
                  <h1 className="font-headline text-2xl font-bold text-primary text-center group-data-[collapsible=icon]:hidden">
                    Helper-E
                  </h1>
                </Link>
              </SidebarHeader>
              <SidebarContent>
                <MainNav />
              </SidebarContent>
            </Sidebar>
            <div className="flex flex-col flex-1 md:ml-[--sidebar-width-icon] lg:ml-64">
              <Header />
              <main className="flex-1 p-4 md:p-6 lg:p-8 pb-20 md:pb-8">
                {children}
              </main>
            </div>
            <BottomNav />
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
