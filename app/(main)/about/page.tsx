import { ABOUT_US } from "@/constants/ui";
import Image from "next/image";
import AboutUsImage from "@/public/images/about-us.png";

export default function AboutUsPage() {
    return (
        <div className="flex flex-col gap-8 justify-center items-center">
            <div className="w-full flex justify-center items-center">
                <h2 className="font-semibold text-primary text-3xl">{ABOUT_US.HEADER}</h2>
            </div>
            <div className="inline-flex flex-row justify-center gap-8 text-right bg-background shadow rounded p-4">
                <div className="basis-1/3">
                    <p className="basis-auto">
                        {ABOUT_US.TEXT}
                    </p>
                </div>
                <Image className="" src={AboutUsImage} height={500} alt="about-us-image"></Image>
            </div>
        </div>
    )
}