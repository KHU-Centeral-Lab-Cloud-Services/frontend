import Image from 'next/image';
import { HOME_FEATURES } from '@/constants/ui';
import basketIcon from '@/public/icons/landing/basket.svg';
import checkRingIcon from '@/public/icons/landing/check-ring.svg';
import moneyIcon from '@/public/icons/landing/money.svg';

const iconMap = {
  basket: basketIcon,
  check: checkRingIcon,
  money: moneyIcon,
} as const;

export default function FeatureBar() {
  return (
    <section className="w-full px-[45px] py-5">
      <div className="bg-secondary rounded-[20px] shadow-[0px_4px_2px_rgba(0,86,179,0.1)] px-[66px] py-7 max-w-[1350px] mx-auto">
        <div className="flex flex-row flex-wrap justify-between items-center gap-12">
          {HOME_FEATURES.map((item) => {
            const icon = iconMap[item.icon];
            return (
              <div
                key={item.text}
                className="flex items-start gap-2 justify-center"
              >
                <Image src={icon} alt={item.text} width={24} height={24} />
                <span className="text-body1 text-ocean-10 whitespace-nowrap font-medium">{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
