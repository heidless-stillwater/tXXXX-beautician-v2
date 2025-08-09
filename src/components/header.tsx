
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useMediaQuery } from '@/hooks/use-media-query';
import { ThemeSwitcher } from './theme-switcher';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#ai-pro-tips', label: 'Pro Tips' },
  { href: '#testimonials', label: 'Testimonials' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isDesktop) {
      setIsMenuOpen(false);
    }
  }, [isDesktop]);

  const NavLink = ({ href, label, className }: { href: string; label: string, className?: string }) => (
    <Link
      href={href}
      className={cn(
        "font-headline text-[18px] font-medium text-muted-foreground transition-colors hover:text-foreground",
        pathname === href ? 'text-primary' : '',
        className
      )}
      onClick={() => setIsMenuOpen(false)}
    >
      {label}
    </Link>
  );

  const desktopNav = (
    <nav className="hidden items-center gap-6 md:flex">
      {navLinks.map((link) => (
        <NavLink key={link.href} {...link} />
      ))}
      <div className="flex items-center gap-2 text-[18px] font-medium text-muted-foreground">
        <Phone className="h-4 w-4" />
        <span>1234 567 890</span>
      </div>
    </nav>
  );

  const mobileNav = (
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <div className="mt-8 flex flex-col gap-6">
            <a href="#home" className="mb-4" onClick={() => setIsMenuOpen(false)}>
              <Logo />
            </a>
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} className="text-lg" />
            ))}
            <div className="mt-4 flex items-center gap-2 font-medium">
              <Phone className="h-5 w-5" />
              <span>1234 567 890</span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Button asChild>
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>Start Here</a>
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm">
      <div className="container flex h-20 items-center justify-between">
        <a href="#home" aria-label="Go to homepage">
          <Logo />
        </a>
        {isClient && isDesktop && desktopNav}
        <div className="flex items-center gap-2">
          {isClient && isDesktop && (
            <Button asChild className="text-[18px]">
              <a href="#contact">Start Here</a>
            </Button>
          )}
          <ThemeSwitcher />
          {isClient && !isDesktop && mobileNav}
        </div>
      </div>
    </header>
  );
}
