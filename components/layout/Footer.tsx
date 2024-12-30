import Image from "next/image";
import Link from "next/link";
import { Icon } from "../common/icon";
import { Button } from "../common/button";
import { HOME_FOOTER_ADDRESS, HOME_FOOTER_EMAIL, HOME_FOOTER_LINKS, HOME_FOOTER_LINKS_TITLE, HOME_FOOTER_RIGHTS, HOME_FOOTER_TEL } from "@/constants/ui";
import IconImage from "@/public/images/icon.png"
import LogoSamandehiImage from "@/public/images/logo-samandehi.png"

export default function Footer() {
    return (
        <div className="w-full flex flex-col justify-center items-center gap-8 bg-secondary text-secondary-foreground rounded rounded-b-none py-8 px-16 font-semibold">
            <div className="flex-1 w-full flex flex-row justify-between border-b-[1px] border-b-secondary-foreground pb-4">
                <div className="flex flex-col gap-6">
                    <Image src={IconImage} alt="icon" />
                    <div className="flex flex-row gap-2"><Icon>home</Icon><p>{HOME_FOOTER_ADDRESS}</p></div>
                    <div className="flex flex-row gap-2"><Icon>phone</Icon><p>{HOME_FOOTER_TEL}</p></div>
                </div>
                <div className="flex flex-col justify-start item-center gap-2">
                    <h5 className="py-2">{HOME_FOOTER_LINKS_TITLE}</h5>
                    {HOME_FOOTER_LINKS.map(v => (
                        <div key={`footer-link-${v.href}`}>
                            <Link href={v.href}><Button className="p-0 m-0 font-semibold underline" variant="link">{v.text}</Button></Link>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col justify-between">
                    <Image src={LogoSamandehiImage} alt="logo-samandehi" />
                    <p>{HOME_FOOTER_EMAIL}</p>
                </div>
            </div>
            <div className="flex justify-center">
                <p>{HOME_FOOTER_RIGHTS}</p>
            </div>
        </div>
    )
}