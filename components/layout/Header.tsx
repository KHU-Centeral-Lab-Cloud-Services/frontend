'use client';
import Image from 'next/image';
import icon from '@/public/images/icon.png';
import { Icon } from '@/components/common/icon';
import { Button } from '@/components/common/button';
import Link from 'next/link';
import { useState } from 'react';
import { HEADER_STATIC_LINKS } from '@/constants/ui';
import AuthButton from '../ui/AuthButton';


export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="top-0 z-50 w-full flex justify-center items-center font-medium mb-8">
      <div className="w-full bg-background shadow p-2 px-12 flex items-center justify-between rounded rounded-t-none">
        <div className="lg:hidden flex items-center">
          <Button
            variant="ghost"
            className="text-foreground focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon>menu</Icon>
          </Button>
        </div>

        {/* Logo (Mobile: Right, Desktop: Left) */}
        <div className="flex items-center justify-start lg:justify-end">
          <Link href="/">
            <Image height={80} src={icon} alt="icon" />
          </Link>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex flex-1 justify-center items-center gap-8 text-base">
          {HEADER_STATIC_LINKS.map((v) => (
            <Link
              key={`header_link_${v.name}`}
              href={v.href}
              className="text-center py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {v.name}
            </Link>
          ))}
        </nav>

        {/* Sign-In Button (Mobile: Inside Burger, Desktop: Right) */}
        <div className="hidden lg:flex items-center justify-end">
          <AuthButton />
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background shadow-md z-10 lg:hidden">
          <div className="flex flex-col items-center py-4">
            {/* Sign-In Button */}
            <div className="flex justify-center w-3/4 text-center mb-4">
              <AuthButton />
            </div>
            {/* Menu Links */}
            <nav className="flex flex-col items-center gap-4 w-full px-6 font-normal text-foreground">
              {HEADER_STATIC_LINKS.map((v) => (
                <Link
                  key={`header_link_${v.name}`}
                  href={v.href}
                  className="w-full text-center py-2"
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
