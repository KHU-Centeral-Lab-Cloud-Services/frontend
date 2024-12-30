import { ROUTES } from "./config";

export const HEADER_STATIC_LINKS: { name: string; href: string }[] = [
  {
    name: "خرید ماشین مجازی",
    href: ROUTES.VPS.BUY,
  },
  { name: "لیست قیمت ها", href: ROUTES.VPS.PRICE },
  { name: "خدمات ما", href: ROUTES.SERVICES.BASE },
  { name: "درباره ما", href: ROUTES.ABOUT },
  { name: "بلاگ", href: ROUTES.BLOG },
];

export const HEADER_SIGNIN_BUTTON: string = "ثبت نام / ورود";
export const HOME_HEADER = "چرا ماشین مجازی آزمایشگاه مرکزی؟";
export const HOME_DESCRIPTION =
  "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.";
export const HOME_BUY_BUTTON = "خرید";
export const HOME_PRICE_LIST = "لیست قیمت ها";
export const HOME_POINTS: { text: string; icon: string }[] = [
  {
    text: "ثبت سفارش در کمتر از 10 دقیقه",
    icon: "timer",
  },
  {
    text: "اختصاص سرور در کمتر از 1 ساعت",
    icon: "check-circle",
  },
  { text: "پرداخت آنلاین / کسر از گرنت", icon: "wallet" },
];

export const HOME_SERVICES_TITLE = "خدمات ما";
export const HOME_SERVICES: {
  title: string;
  description: string;
  icon: string;
  href: string;
}[] = [
  {
    title: "سرور مجازی",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
    icon: "server",
    href: ROUTES.SERVICES.VPS,
  },
  {
    title: "پشتیبانی آنلاین",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
    icon: "support",
    href: ROUTES.SERVICES.SUPPORT,
  },
];
export const HOME_SERVICES_MORE_INFO = "اطلاعات بیشتر";
export const HOME_BUY_VPS_TITLE = "مراحل خرید سرور مجازی";
export const HOME_BUY_VPS_PLANS = "اشتراک ها و هزینه ها";
export const HOME_FOOTER_RIGHTS =
  "کلیه حقوق این سایت متعلق به دانشگاه خوارزمی میباشد.";
export const HOME_FOOTER_ADDRESS =
  "آدرس : تهران ، پونک ، ایران زمین شمالی ، اعلایی یک";
export const HOME_FOOTER_TEL = "شماره پشتیبانی : 09378805665";
export const HOME_FOOTER_LINKS_TITLE = "دسترسی های سایت";
export const HOME_FOOTER_LINKS: { text: string; href: string }[] = [
  { text: "درباره ما", href: ROUTES.ABOUT },
  { text: "خرید اشتراک", href: ROUTES.VPS.BUY },
  { text: "بلاگ ها", href: ROUTES.BLOG },
];
export const HOME_FOOTER_EMAIL = "Support@khu.server.ir";

export const ERROR_MESSAGES: { [key in string]: string } = {
  EMAIL_REQUIRED: "وارد کردن ایمیل اجباری است",
  EMAIL_INVALID: "ایمیل وارد شده اشتباه است",
  PASSWORD_MIN_LENGTH: "حداقل طول رمز 8 کاراکتر است",
  PASSWORD_REQUIRED: "وارد کردن رمز اجباری است",
  PASSWORD_REPEAT_INVALID: "تکرار رمز اشتباه است"
};
