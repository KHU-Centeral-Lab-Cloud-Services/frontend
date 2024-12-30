import { Button } from "@/components/common/button";
import { Icon } from "@/components/common/icon";
import { HOME_BUY_BUTTON, HOME_BUY_VPS_PLANS, HOME_BUY_VPS_TITLE, HOME_DESCRIPTION, HOME_HEADER, HOME_POINTS, HOME_PRICE_LIST, HOME_SERVICES, HOME_SERVICES_MORE_INFO, HOME_SERVICES_TITLE } from "@/constants/ui";
import HomeImage from "@/public/images/home.png";
import BuyVpsRoadmapImage from "@/public/images/buy-vps-roadmap.png";
import Image from "next/image";
import Link from "next/link";
import Plans from "@/components/ui/Plans";

export default function HomePage() {
    return (
        <div className="w-full space-y-12">
            {/* Heading */}
            <div className="flex flex-row gap-6">
                <div className="flex flex-col justify-start items-start gap-4 basis-5/12 bg-background rounded shadow p-8">
                    <h2 className="font-semibold text-primary text-3xl">{HOME_HEADER}</h2>
                    <p>{HOME_DESCRIPTION}</p>
                    <div className="w-full flex-1 flex flex-row justify-end items-end gap-4">
                        <Button variant="outline">{HOME_PRICE_LIST}</Button>
                        <Button className="flex px-12 gap-2" variant="default">
                            <span>{HOME_BUY_BUTTON}</span><Icon className="text-lg">cart-download</Icon>
                        </Button>
                    </div>
                </div>
                <div className="basis-7/12">
                    <Image src={HomeImage} alt="home-image" />
                </div>
            </div>

            {/* Points */}
            <div className="flex flex-row justify-between items-stretch px-24 py-8 rounded bg-secondary text-secondary-foreground">
                {HOME_POINTS.map(v => (
                    <div key={v.icon} className="flex justify-center items-center gap-2">
                        <Icon size="sm">{v.icon}</Icon><span>{v.text}</span>
                    </div>))}
            </div>

            {/* Services */}
            <div className="px-12">
                <h3 className="text-2xl font-bold my-16">{HOME_SERVICES_TITLE}</h3>
                <div className="flex flex-col gap-24">
                    {HOME_SERVICES.map((v, i) => (
                        <div key={v.href} className={`w-full flex ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"} gap-8`}>
                            <div className="basis-1/3"><Icon className="text-primary text-[20rem]">{v.icon}</Icon></div>
                            <div className="flex-1 flex flex-col gap-4 px-8 py-10 bg-background rounded">
                                <h4 className="text-3xl text-primary">{v.title}</h4>
                                <p className="flex-1">{v.description}</p>
                                <div className="w-full flex justify-end">
                                    <Link href={v.href}>
                                        <Button className="px-4 flex gap-4"><span>{HOME_SERVICES_MORE_INFO}</span><Icon>chevron-left</Icon></Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* VPS Buy */}
            <div className="">
                <h3 className="text-2xl font-bold my-16 px-12">{HOME_BUY_VPS_TITLE}</h3>
                <Image src={BuyVpsRoadmapImage} alt="buy-vps-roadmap" />
            </div>

            {/* Plans */}
            <div className="">
                <h3 className="text-2xl font-bold mt-16 px-12">{HOME_BUY_VPS_PLANS}</h3>
                <Plans
                    plans={[
                        {
                            name: "پلن 1",
                            ram: "4GB",
                            core: 2,
                            disk: "100GB",
                            duration: "15 روز",
                            price: "120,000"
                        }, {
                            name: "پلن 2",
                            ram: "4GB",
                            core: 3,
                            disk: "100GB",
                            duration: "15 روز",
                            price: "120,000"
                        }, {
                            name: "پلن 3",
                            ram: "4GB",
                            core: 4,
                            disk: "100GB",
                            duration: "15 روز",
                            price: "720,000"
                        }, {
                            name: "پلن 4",
                            ram: "8GB",
                            core: 4,
                            disk: "1000GB",
                            duration: "15 روز",
                            price: "920,000"
                        }, {
                            name: "پلن 5",
                            ram: "16GB",
                            core: 4,
                            disk: "1000GB",
                            duration: "15 روز",
                            price: "1,120,000"
                        },
                    ]}
                />
            </div>

            {/* Reviews */}
            <div>

            </div>
        </div>
    )
}