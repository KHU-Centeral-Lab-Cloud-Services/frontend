import Image from 'next/image';
import Link from 'next/link';
import { HEADER_STATIC_LINKS } from '@/constants/ui';
import AuthButton from '../ui/AuthButton';
import logo from '@/public/images/landing/logo.png';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full mb-8">
      <div className="w-full bg-background border-b border-secondary shadow-e2 flex items-center justify-between px-[4.875rem] py-3 rounded-b-[20px]">
        <Link href="/" className="shrink-0">
          <Image src={logo} alt="دانشگاه خوارزمی" height={60} width={59} className="h-[60px] w-auto" />
        </Link>

        <nav className="flex flex-1 justify-start items-center gap-9 px-[74px]">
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

        <div className="flex items-center shrink-0">
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
