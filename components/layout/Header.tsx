'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/common/button';
import { Icon } from '@/components/common/icon';
import { HEADER_STATIC_LINKS } from '@/constants/ui';
import AuthButton from '../ui/AuthButton';
import logo from '@/public/images/landing/logo.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full mb-4 lg:mb-8">
      <div className="w-full bg-background border-b border-secondary shadow-e2 flex items-center justify-between px-4 sm:px-8 lg:px-[4.875rem] py-3 rounded-b-[20px]">
        <div className="lg:hidden">
          <Button
            variant="ghost"
            className="text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="منو"
          >
            <Icon>menu</Icon>
          </Button>
        </div>

        <Link href="/" className="shrink-0 order-1 lg:order-none">
          <Image src={logo} alt="دانشگاه خوارزمی" height={60} width={59} className="h-[60px] w-auto" />
        </Link>

        <nav className="hidden lg:flex flex-1 justify-center items-center gap-6 xl:gap-9 order-2">
          {HEADER_STATIC_LINKS.map((v) => (
            <Link
              key={`header_link_${v.name}`}
              href={v.href}
              className="text-foreground text-base font-semibold py-2.5 px-2.5 hover:text-primary transition-colors"
            >
              {v.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0 order-3">
          <AuthButton />
        </div>
      </div>

      {isMenuOpen && (
        <div className="absolute top-full inset-x-0 bg-background shadow-e5 z-10 lg:hidden border-b border-secondary">
          <div className="flex flex-col items-center py-4 gap-4 px-6">
            <AuthButton />
            <nav className="flex flex-col items-center gap-3 w-full">
              {HEADER_STATIC_LINKS.map((v) => (
                <Link
                  key={`header_mobile_${v.name}`}
                  href={v.href}
                  className="w-full text-center py-2 text-foreground font-semibold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {v.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
