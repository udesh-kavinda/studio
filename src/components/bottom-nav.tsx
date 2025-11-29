'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, ArrowRightLeft, Mic, BookHeadphones, BookText } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/currency-converter', label: 'Currency', icon: ArrowRightLeft },
  { href: '/speech-topic-generator', label: 'Speech', icon: Mic },
  { href: '/dictation-practice', label: 'Dictation', icon: BookHeadphones },
  { href: '/vocabulary-builder', label: 'Vocab', icon: BookText },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur-sm md:hidden">
      <div className="grid h-16 grid-cols-5 items-center">
        {navItems.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary',
              pathname === item.href && 'text-primary'
            )}
          >
            <item.icon className={cn('h-5 w-5', pathname === item.href ? 'text-primary' : 'text-muted-foreground')} />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
