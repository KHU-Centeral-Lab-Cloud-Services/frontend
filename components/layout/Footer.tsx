import Image from "next/image";
import Link from "next/link";
import {
  HOME_FOOTER_ADDRESS,
  HOME_FOOTER_EMAIL,
  HOME_FOOTER_LINKS,
  HOME_FOOTER_LINKS_TITLE,
  HOME_FOOTER_RIGHTS,
  HOME_FOOTER_TEL,
} from "@/constants/ui";
import logo from "@/public/images/landing/logo.png";
import enamad from "@/public/images/landing/enamad.png";
import mapIcon from "@/public/icons/landing/map.svg";
import phoneIcon from "@/public/icons/landing/phone.svg";

export default function Footer() {
  return (
    <footer className="w-full bg-secondary text-foreground rounded-t-[20px] py-8 px-16 mt-12">
      <div className="max-w-[1160px] mx-auto">
        <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-[auto_auto_auto] gap-x-8 gap-y-4 pb-6 border-b border-foreground/20">
          <div className="col-start-1 row-start-1">
            <Image src={logo} alt="دانشگاه خوارزمی" height={80} width={59} className="h-20 w-auto" />
          </div>

          <div className="col-start-2 row-start-1 row-span-3 flex flex-col items-start text-right gap-3">
            <h5 className="text-title3 font-bold py-2">{HOME_FOOTER_LINKS_TITLE}</h5>
            {HOME_FOOTER_LINKS.map((v) => (
              <Link
                key={`footer-link-${v.href}`}
                href={v.href}
                className="text-primary text-title3 font-bold underline underline-offset-4 hover:text-sky-08 transition-colors"
              >
                {v.text}
              </Link>
            ))}
          </div>

          <div className="col-start-3 row-start-1 justify-self-end">
            <Image
              src={enamad}
              alt="نماد اعتماد الکترونیکی"
              width={120}
              height={120}
              className="w-auto h-24 object-contain"
            />
          </div>

          <div className="col-start-1 row-start-2 flex items-center gap-2.5">
            <Image src={mapIcon} alt="" width={24} height={24} className="shrink-0" aria-hidden />
            <p className="text-title3 font-bold">{HOME_FOOTER_ADDRESS}</p>
          </div>

          <div className="col-start-1 row-start-3 flex items-center gap-2.5">
            <Image src={phoneIcon} alt="" width={24} height={24} className="shrink-0" aria-hidden />
            <p className="text-title3 font-bold">{HOME_FOOTER_TEL}</p>
          </div>

          <p className="col-start-3 row-start-3 self-center justify-self-end text-title3 font-bold">
            {HOME_FOOTER_EMAIL}
          </p>
        </div>

        <p className="text-title3 font-bold text-center pt-6">{HOME_FOOTER_RIGHTS}</p>
      </div>
    </footer>
  );
}
