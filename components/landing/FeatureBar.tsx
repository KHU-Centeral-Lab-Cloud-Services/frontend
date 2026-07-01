import { BasketIcon, CheckRingIcon, MoneyIcon } from '@/components/common/icons';
import { HOME_FEATURES } from '@/constants/ui';

const iconMap = {
  basket: BasketIcon,
  check: CheckRingIcon,
  money: MoneyIcon,
} as const;

export default function FeatureBar() {
  return (
    <section className="w-full px-4 sm:px-8 lg:px-11 py-4">
      <div className="bg-secondary rounded-[20px] shadow-[0px_4px_2px_rgba(0,86,179,0.1)] px-6 sm:px-12 lg:px-16 py-7 max-w-[1350px] mx-auto">
        <div className="flex flex-col lg:flex-row flex-wrap justify-center lg:justify-between items-center gap-6 lg:gap-12">
          {HOME_FEATURES.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.text}
                className="flex items-center gap-2.5 justify-center"
              >
                <span className="text-body1 text-ocean-10 whitespace-nowrap">{item.text}</span>
                <Icon className="text-ocean-10 shrink-0" size={24} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
