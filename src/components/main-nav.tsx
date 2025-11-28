'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ArrowRightLeft,
  Mic,
  BookHeadphones,
  BookText,
} from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/currency-converter', label: 'Currency Converter', icon: ArrowRightLeft },
  { href: '/speech-topic-generator', label: 'Speech Topics', icon: Mic },
  { href: '/dictation-practice', label: 'Dictation Practice', icon: BookHeadphones },
  { href: '/vocabulary-builder', label: 'Vocabulary Builder', icon: BookText },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} legacyBehavior passHref>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={item.label}
              className={cn(
                'group-data-[collapsible=icon]:justify-center',
                pathname === item.href ? 'bg-sidebar-accent' : ''
              )}
            >
              <a>
                <item.icon className="h-5 w-5" />
                <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
              </a>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
