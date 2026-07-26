import { ROUTES } from "./config";
import serviceVps from "@/public/images/landing/service-vps.png";
import serviceBiology from "@/public/images/landing/service-biology.png";
import servicePhysics from "@/public/images/landing/service-physics.png";
import serviceChemistry from "@/public/images/landing/service-chemistry.png";
import BubbleLight from "@/public/icons/server/create/Bubble_light.svg";
import Chart from "@/public/icons/server/create/Chart.svg";
import ChartAlt from "@/public/icons/server/create/Chart_alt.svg";
import FileDockDuotone from "@/public/icons/server/create/File_dock_duotone.svg";
import FileDuotone from "@/public/icons/server/create/File_duotone.svg";
import darhboard from "@/public/icons/server/create/darhboard.svg";
import { StaticImageData } from "next/image";
import { Column } from "@/components/common/datatable";

export const HEADER_STATIC_LINKS: { name: string; href: string }[] = [
  { name: "لیست خدمات", href: ROUTES.SERVICES.BASE },
  { name: "لیست قیمت ها", href: ROUTES.VPS.PRICE },
  { name: "درباره ما", href: ROUTES.ABOUT },
  { name: "بلاگ ها", href: ROUTES.BLOG },
];

export const HEADER_SIGNIN_BUTTON = "ثبت نام / ورود";
export const HEADER_DASHBOARD_BUTTON = "ورود به داشبورد";

export const HOME_HERO_TITLE = "خدمات خوارزمی برای شما";
export const HOME_HERO_SUBTITLE = "خروجی دقیق برای اهداف شما";
export const HOME_HERO_CTA = "لیست خدمات";

export const HOME_FEATURES: { text: string; icon: "basket" | "check" | "money" }[] = [
  { text: "ثبت خدمت در کمتر از 10 دقیقه", icon: "basket" },
  { text: "اختصاص خدمات در کمتر از 1 ساعت", icon: "check" },
  { text: "پرداخت آنلاین / کسر از گرنت", icon: "money" },
];

export const HOME_SERVICES: {
  title: string;
  description: string;
  image: StaticImageData;
  href: string;
  theme: "sky" | "leaf" | "ocean" | "fire";
}[] = [
  {
    title: "سرور مجازی",
    description: "ثبت خدمات آزمایشگاهی سریع",
    image: serviceVps,
    href: ROUTES.SERVICES.VPS,
    theme: "leaf",
  },
  {
    title: "آزمایش زیست",
    description: "ثبت خدمات آزمایشگاهی سریع",
    image: serviceBiology,
    href: ROUTES.SERVICES.BASE,
    theme: "ocean",
  },
  {
    title: "آزمایش فیزیک",
    description: "ثبت خدمات آزمایشگاهی سریع",
    image: servicePhysics,
    href: ROUTES.SERVICES.BASE,
    theme: "sky",
  },
  {
    title: "آزمایش شیمی",
    description: "ثبت خدمات آزمایشگاهی سریع",
    image: serviceChemistry,
    href: ROUTES.SERVICES.BASE,
    theme: "fire",
  },
];
export const HOME_SERVICES_CTA = "ثبت درخواست";
export const HOME_SERVICES_MORE_INFO = "بیشتر...";

export const HOME_STEPS_TITLE = "مراحل درخواست خدمات آزمایشگاهی";
export const HOME_STEPS: {
  step: string;
  title: string;
  icon: "form" | "send" | "done" | "archive";
}[] = [
  { step: "مرحله اول", title: "تکمیل فرم درخواست", icon: "form" },
  { step: "مرحله دوم", title: "ثبت درخواست", icon: "send" },
  { step: "مرحله سوم", title: "تایید توسط مسئول", icon: "done" },
  { step: "مرحله چهارم", title: "دریافت نتایج", icon: "archive" },
];

export const HOME_REVIEWS_TITLE = "نظرات شما";
export const HOME_REVIEWS: {
  quote: string;
  author: string;
  rating: number;
}[] = [
  {
    quote: "پشتیبانی عالی. بدون قطع و وصلی. پیشنهاد میکنم بهتون!",
    author: "آرش نظری",
    rating: 5,
  },
  {
    quote: "پشتیبانی عالی. بدون قطع و وصلی. پیشنهاد میکنم بهتون!",
    author: "آرش نظری",
    rating: 1,
  },
  {
    quote: "پشتیبانی عالی. بدون قطع و وصلی. پیشنهاد میکنم بهتون!",
    author: "آرش نظری",
    rating: 2,
  },
  {
    quote: "پشتیبانی عالی. بدون قطع و وصلی. پیشنهاد میکنم بهتون!",
    author: "آرش نظری",
    rating: 3,
  },
  {
    quote: "پشتیبانی عالی. بدون قطع و وصلی. پیشنهاد میکنم بهتون!",
    author: "آرش نظری",
    rating: 4,
  },
];

export const HOME_BLOGS: {
  title: string;
  excerpt: string;
  day: string;
  month: string;
  href: string;
  image: string;
}[] = [
  {
    title: "اهمیت اجاره سرور مجازی دانشگاه مرکزی؟",
    excerpt: "در این سری بلاگ به اهمیت اجاره سرور های مجازی پرداخته میشود...",
    day: "۱۷",
    month: "شهریور",
    href: ROUTES.BLOG,
    image: "/images/landing/blog-2.png",
  },
  {
    title: "اهمیت اجاره سرور مجازی دانشگاه مرکزی؟",
    excerpt: "در این سری بلاگ به اهمیت اجاره سرور های مجازی پرداخته میشود...",
    day: "۱۷",
    month: "شهریور",
    href: ROUTES.BLOG,
    image: "/images/landing/blog-1.png",
  },
  {
    title: "اهمیت اجاره سرور مجازی دانشگاه مرکزی؟",
    excerpt: "در این سری بلاگ به اهمیت اجاره سرور های مجازی پرداخته میشود...",
    day: "۱۷",
    month: "شهریور",
    href: ROUTES.BLOG,
    image: "/images/landing/blog-4.png",
  },
  {
    title: "اهمیت اجاره سرور مجازی دانشگاه مرکزی؟",
    excerpt: "در این سری بلاگ به اهمیت اجاره سرور های مجازی پرداخته میشود...",
    day: "۱۷",
    month: "شهریور",
    href: ROUTES.BLOG,
    image: "/images/landing/blog-3.png",
  },
];

/** @deprecated use HOME_HERO_* */
export const HOME_HEADER = HOME_HERO_TITLE;
/** @deprecated use HOME_HERO_SUBTITLE */
export const HOME_DESCRIPTION = HOME_HERO_SUBTITLE;
export const HOME_BUY_BUTTON = "خرید";
export const HOME_PRICE_LIST = "لیست قیمت ها";
/** @deprecated use HOME_FEATURES */
export const HOME_POINTS: { text: string; icon: string }[] = HOME_FEATURES.map((f) => ({
  text: f.text,
  icon: f.icon === "basket" ? "timer" : f.icon === "check" ? "check-circle" : "wallet",
}));
export const HOME_BUY_VPS_TITLE = "مراحل خرید سرور مجازی";
export const HOME_BUY_VPS_PLANS = "اشتراک ها و هزینه ها";
export const HOME_FOOTER_RIGHTS =
  "کلیه حقوق این سایت متعلق به دانشگاه خوارزمی میباشد.";
export const HOME_FOOTER_ADDRESS =
  "آدرس : تهران ، پونک ، ایران زمین شمالی ، اعلایی چهار";
export const HOME_FOOTER_TEL = "شماره پشتیبانی : 09378805665";
export const HOME_FOOTER_LINKS_TITLE = "دسترسی های سایت";
export const HOME_FOOTER_LINKS: { text: string; href: string }[] = [
  { text: "درباره ما", href: ROUTES.ABOUT },
  { text: "خرید اشتراک", href: ROUTES.VPS.BUY },
  { text: "بلاگ ها", href: ROUTES.BLOG },
];
export const HOME_FOOTER_EMAIL = "support@khu.server.ir";

export const AUTH_BACK_BUTTON = "بازگشت";

export const SIGNIN_FORM = {
  TITLE: "خوش آمدید!",
  DESCRIPTION: "لطفا اطلاعات خود را وارد کنید",
  SUBMIT_BUTTON: "ورود",
  EMAIL_LABEL: "ایمیل",
  PASSWORD_LABEL: "رمز عبور",
  CAPTCHA_LABEL: "کد امنیتی",
  SWITCH_SIGN_UP_TEXT: "حساب کاربری ندارید؟",
  SWITCH_SIGNUP_LINK_TEXT: "ساخت حساب کاربری",
  FORGOT_PASSWORD_LINK_TEXT: "فراموشی رمز عبور",
  REMEMBER_ME_TEXT: "مرا به خاطر بسپر",
};

export const SIGNUP_FORM = {
  TITLE: "ساخت حساب کاربری",
  DESCRIPTION: "",
  SUBMIT_SEND_OTP_BUTTON: "ارسال کد یکبار مصرف",
  SUBMIT_SIGNUP_BUTTON: "تایید",
  EMAIL_LABEL: "ایمیل",
  CAPTCHA_LABEL: "کد امنیتی",
  OTP_LABEL: "کد ارسال شده",
  SWITCH_SIGN_IN_TEXT: "حساب کاربری دارید؟",
  SWITCH_SIGNIN_LINK_TEXT: "ورود به حساب کاربری",
};

export const SIGNUP_COMPLETE_FORM = {
  TITLE: "همین حالا شروع کن!",
  DESCRIPTION: "اطلاعات اولیه را پر کنید تا به حساب خود وارد شوید.",
  FULLNAME: "نام و نام خانوادگی",
  PASSWORD: "رمز عبور",
  CONFIRM_PASSWORD: "تکرار رمز عبور",
};

export const SERVER_REQ_FORM = {
  TITLE: "فرم درخواست سرور",
  DESCRIPTION:
    "کاربرانی که با ایمیلی غیر از ایمیل دانشگاهی ثبت نام کرده اند فرآیند بررسی هویتشان تا حداقل 1 روز کاری خواهد برد.",
  FIRST_NAME: "نام",
  LAST_NAME: "نام خانوادگی",
  EMAIL_LABEL: "ایمیل",
  PHONE_NUMBER_LABEL: "شماره همراه",
  NATIONAL_ID_LABEL: "کد ملی",
  UNI_ID_LABEL: "شماره دانشجویی / استادی",
  SUMIBT_BUTTON: "ادامه",
  NOT_VERIFIED_MODAL_TITLE: "درخواست سرور",
  NOT_VERIFIED_MODAL_DESCRIPTION: `به علت درخواست سرور با ایمیل غیر دانشگاهی، اطلاعات هویتی شما  24 الی 72 ساعت توسط کارشناسان بررسی و تایید میشود. تایید درخواست شما از طریق ایمیل اطلاع رسانی خواهد شد.
 از صبر و شکیبایی شما ممنونیم.`,
  NOT_VERIFIED_MODAL_BUTTON: "فهمیدم",
};

export const USER_PROFILE_FORM = {
  FIRST_NAME: "نام",
  LAST_NAME: "نام خانوادگی",
  PHONE_NUMBER: "شماره همراه",
  NATIONAL_ID: "کد ملی",
};

export const USER_DASHBOARD = {
  ROOT_LINK_TEXT: "داشبورد",
  PROFILE_LINK_TEXT: "پروفایل",
  MY_VPS: "سرورهای فعال",
  BUY: "خرید سرور",
  LOGOUT: "خروج",
  BUY_NO_SERVER_AVAILABLE_BUTTON: "بهم اطلاع بده",
  BUY_NO_SERVER_AVAILABLE:
    "در حال حاضر سرور فعالی برای اجاره موجود نیست. برای دریافت اطلاعیه موجودی میتوانید دکمه ی بهم اطلاع بده را فشار دهید.",
  BUY_REQUEST_NOT_VERIFIED:
    "کاربرانی که با ایمیلی غیر از ایمیل دانشگاهی ثبت نام کرده اند فرآیند بررسی هویتشان تا حداقل 1 روز کاری خواهد برد.",
};

export const ADMIN_DASHBOARD = {
  ROOT_LINK_TEXT: "داشبورد",
  CUSTOMERS: "مدیریت مشتریان",
  SERVICES: "مدیریت خدمات",
  REQUESTS: "مدیریت درخواست ها",
  STAFF: "مدیریت کارکنان",
  LABS: "مدیریت آزمایشگاه ها",
  ALL_VPS: "سرورها",
  CREATE_VPS: "افزودن سرور",
  NOTIFICATIONS: "اعلان ها",
  LOGOUT: "خروج",
  MANAGER_ROLE_TEXT: "مدیر",
};
export const SERVICE_PAGE = {
  TITLE: "مدیریت خدمات",
  ADD_BUTTON: "افزودن خدمت",
  ACTIVE_TAB: "فعال",
  INACTIVE_TAB: "غیرفعال",
  MANAGE_BUTTON: "مدیریت",
  MODAL_TITLE: "افزودن خدمت جدید",
  MODAL_NAME_LABEL: "نام خدمت",
  MODAL_NAME_PLACEHOLDER: "نام خدمت را وارد کنید",
  MODAL_LAB_LABEL: "آزمایشگاه",
  MODAL_LAB_PLACEHOLDER: "نام آزمایشگاه را وارد کنید",
  MODAL_CANCEL_BUTTON: "انصراف",
  MODAL_SUBMIT_BUTTON: "ثبت",
};

export const SERVICE_PAGE_DATA_TABLE_COLUMNS: Column[] = [
  { key: "select", label: "" },
  { key: "serviceName", label: "نام خدمت" },
  { key: "lab", label: "آزمایشگاه", filterable: "search",  filterQueryParam: "lab", },
  { key: "creator", label: "ایجاد کننده", filterable: "search",  filterQueryParam: "creator", },
  { key: "requestCount", label: "تعداد درخواست" },
  { key: "createdAt", label: "تاریخ ساخت" },
  //{ key: "actions", label: "اقدامات" },
];

export const SERVICE_CREATE_PAGE = {
  TITLE: "تعریف خدمت",
  NAME_LABEL: "نام خدمت",
  NAME_PLACEHOLDER: "نام خدمت را وارد کنید",
  BASE_COST_LABEL: "هزینه پایه",
  BASE_COST_PLACEHOLDER: "هزینه پایه را وارد کنید",
  DEVICE_CODE_LABEL: "کد اختصاری دستگاه",
  DEVICE_CODE_PLACEHOLDER: "کد اختصاری دستگاه را وارد کنید",
  DESCRIPTION_LABEL: "توضیحات",
  DESCRIPTION_PLACEHOLDER: "توضیحات خدمت را وارد کنید",
  LAB_LABEL : "آزمایشگاه",
  LAB_PLACEHOLDER: "توضیحات خدمت را وارد کنید",
  NEXT_BUTTON: "ذخیره جزئیات",
  MEASUREMENT_UNIT_LABEL: "محاسبه بر اساس:",
  MEASUREMENT_UNIT_OPTIONS: [    
    { value: "DURATION_MINUTE", label: "دقیقه" },
    { value: "DURATION_HOUR", label: "ساعت" },
    { value: "DURATION_DAY", label: "روز" },
    { value: "SAMPLE_COUNT", label: "تعداد نمونه" },
    
  ],
  UPLOAD_TEXT: "برای آپلود کلیک کنید و یا عکس خدمت بارگذاری کنید.",
  DETAILS_BANNER: "جزئیات خدمت",
  FORM_BUILDER_NOTICE: "برای اضافه کردن سوالات فرم‌ساز اطلاعات اولیه را ذخیره کنید.",
  SAVE_BUTTON: "ذخیره جزئیات",
  CANCEL_BUTTON: "لغو",
};

export const FORM_BUILDER_QUESTION_TYPES = [
  { label: "متن کوتاه", icon: FileDockDuotone, type : "text" },
  { label:"متن بلند ", icon: FileDuotone, type : "textarea" },
  { label: "عدد", icon: Chart, type : "number"  },
  { label: "چند گزینه ای",icon: BubbleLight, type: "radiobutton"  },
  { label: " تائیدیه ",icon: darhboard,type: "checkbox"  },
  { label: "طیفی", icon: ChartAlt, type: "range" },
];

export const FIELD_MODAL = {
  QUESTION_LABEL: "سوال",
  QUESTION_PLACEHOLDER: "متن سوال خود را وارد کنید",
  DESCRIPTION_LABEL: "توضیحات",
  DESCRIPTION_PLACEHOLDER: "توضیحات را وارد کنید",
  REQUIRED_LABEL: "پاسخ به سوال اجباری باشد",
  SAVE_BUTTON: "ذخیره",
  CANCEL_BUTTON: "انصراف",
};

export const SERVICE_BUILDER_PAGE = {
  TITLE: "تعریف خدمت",
  DETAILS_BANNER: "جزئیات خدمت",
  EMPTY_CANVAS_TEXT: "نوع سوالی که برای ایجاد فرم لازم دارید از ستون سمت راست دارید از ستون سمت راست به فضای خالی بکشید",
};

export const PLANS = {
  TITLE: "نام سرویس",
  RAM: { TEXT: "رم", UNIT: "GB" },
  CPU: { TEXT: "سی پی یو", UNIT: "" },
  GPU: { TEXT: "جی پی یو", UNIT: "" },
  STORAGE: { TEXT: "هارد", UNIT: "GB" },
  DURATION: { TEXT: "تعداد روز اشتراک", UNIT: "روز" },
  PRICE: "قیمت (تومان)",
};

export const CURRENCY_TEXT = "تومان";

export const BUY_PAGE = {
  TITLE: "لیست پلن ها",
  DESCRIPTION:
    "توجه داشته باشید که با انتخاب پلن و پرداخت هزینه قابلیت تغییر سرویس تا زمان اتمام اشتراک مقدور نمیباشد!",
  BACK_BUTTON_TEXT: "قبلی",
};

export const CHECKOUT_FORM = {
  PRICE_TEXT: "مبلغ قابل پرداخت",
  PAY_BUTTON: "پرداخت",
  DISCOUNT_LABEL: "کد تخفیف",
  DISCOUNT_PLACEHOLDER: "کد تخفیف خود را وارد کنید",
  DISCOUNT_SUBMIT: "تایید",
  PAYMENT_FINAL_NO_CASHBACK_ALERT:
    "توجه داشته باشید که با انتخاب پلن و پرداخت هزینه قابلیت تغییر سرویس تا زمان اتمام اشتراک مقدور نمیباشد!",
  PAYMENT_FULFILLED_DESCRIPTION:
    "پس از پرداخت مبلغ پلن انتخابی خود، به پرتال خود بازگشته و سپس، کد رهگیری خود را وارد نمایید.",
  PAYMENT_ALERT:
    "توجه داشته باشید که با انتخاب پلن و پرداخت هزینه قابلیت تغییر سرویس تا زمان اتمام اشتراک مقدور نمیباشد!",
  BACK_BUTTON: "قبلی",
  CANCEL_BUTTON: "لغو",
};

export const TRACK_PAYMENT_FORM = {
  PRICE_TEXT: "مبلغ پرداخت شده",
  TRACKING_CODE_LABEL: "کد رهگیری",
  TRACKING_CODE_PLACEHOLDER: "کد رهگیری را وارد نمایید",
  TRACKING_CODE_SUBMIT: "تایید",
  TRACKING_CODE_SUBMIT_WARNING:
    "پس از وارد کردن کد رهگیری درخواست شما نهایی شده و برای کارشناسان برای تایید نهایی ارسال میشود. از صحیح بودن کد رهگیری خود اطمینان حاصل فرمایید.",
};

export const ERROR_MESSAGES = {
  EMAIL_REQUIRED: "وارد کردن ایمیل اجباری است",
  EMAIL_INVALID: "ایمیل وارد شده اشتباه است",
  PASSWORD_MIN_LENGTH: "حداقل طول رمز عبور 8 کاراکتر است",
  PASSWORD_REQUIRED: "وارد کردن رمز اجباری است",
  PASSWORD_REPEAT_INVALID: "تکرار رمز اشتباه است",
  CAPTCHA_REQUIRED: "وارد کردن کد امنیتی اجباری است",
  FIRST_NAME_SHORT: "نام وارد شده کوتاه است",
  LAST_NAME_SHORT: "نام خانوادگی وارد شده کوتاه است",
  PHONE_NUMBER_REQUIRED: "وارد کردن شماره همراه اجباری است",
  PHONE_NUMBER_INVALID: "شماره همراه اشتباه می باشد",
  NATIONAL_ID_REQUIRED: "وارد کردن کد ملی اجباری است",
  NATIONAL_ID_INVALID: "کد ملی اشتباه می باشد",
  UNI_ID_REQUIRED: "وارد کردن شماره دانشجویی / استادی اجباری است",
  UNI_ID_INVALID: "شماره دانشجویی / استادی اشتباه می باشد",
  FIELD_CANT_BE_EMPTY: "مقدار وارد شده نمیتواند خالی باشد",
  LAB_ABBREVIATION_INVALID: "کد اختصاری باید دو حرف انگلیسی بزرگ باشد",
};

export const TOAST_MESSAGES = {
  SUCCESSFUL_REQUEST_DEFAULT_MESSAGE: "درخواست با موفقیت انجام شد",
  FAILED_REQUEST_DEFAULT_MESSAGE: "درخواست با مشکل مواجه شد",
  FAILED_REQUEST_USER_RETRY: "لطفا دوباره تلاش کنید",
  LOGGED_IN_SUCCESS: "با موفقیت وارد شدید",
  PROFILE_NOT_COMPLETED: "لطفا پروفایل خود را تکمیل کنید",
};

export const API_MESSAGES = {
  LOGOUT: "با موفقیت خارج شدید",
};

export const SERVER_CONFIGURATIONS = {
  RAM: [1, 2, 4, 8, 12, 16, 32, 64],
  CPU: [1, 2, 4, 6, 8],
  STORAGE: [50, 100, 150, 200, 300, 500, 1000],
};

export const ABOUT_US = {
  HEADER: "درباره ما",
  TEXT: `ما یک تیم پویا از دانشجویان و متخصصان فناوری اطلاعات دانشگاه خوارزمی هستیم که با هدف تسهیل و بهینه‌سازی فرآیند تخصیص سرورهای مورد نیاز کاربران دانشگاه، این پلتفرم را طراحی کرده‌ایم.
در این پلتفرم، تلاش کرده‌ایم فرآیند درخواست، تخصیص و مدیریت سرورها را کاملاً خودکار، سریع و شفاف ارائه دهیم تا اعضای هیئت علمی، دانشجویان و پژوهشگران بدون دغدغه‌های فنی بتوانند بر پروژه‌ها و تحقیقات خود تمرکز کنند.
ماموریت ما، ارائه یک راه‌حل کارآمد و مدرن است که نیازهای روزافزون جامعه دانشگاهی را در زمینه دسترسی به منابع محاسباتی پاسخ دهد. این سامانه با تکیه بر تکنولوژی‌های روز دنیا، امنیت بالا و سادگی در استفاده، به گونه‌ای طراحی شده که هر کاربر به آسانی بتواند منابع مناسب خود را دریافت و مدیریت کند.
چرا ما؟
سرعت و کارایی: فرآیند درخواست و تخصیص سرورها در کمترین زمان ممکن انجام می‌شود.

شفافیت: کاربران می‌توانند وضعیت درخواست‌ها و منابع خود را به‌صورت لحظه‌ای مشاهده کنند.
امنیت: امنیت اطلاعات کاربران و سرورها در بالاترین سطح تضمین شده است.
پشتیبانی حرفه‌ای: تیم پشتیبانی ما همواره آماده پاسخ‌گویی به سوالات و نیازهای کاربران است.
با این پلتفرم، گامی در راستای بهبود زیرساخت‌های فناوری دانشگاه خوارزمی برداشته‌ایم و به دنبال توسعه بیشتر برای ارائه خدماتی فراتر از انتظار شما هستیم.`,
};

/* Data Tables Columns Dictionary */
export const MY_VPS_PAGE_DATA_TABLE_COLUMNS: Column[] = [
  {
    key: "id",
    label: "پلن",
    align: "right",
    width: "200px",
  },
  {
    key: "price",
    label: "مبلغ (تومان)",
    align: "center",
    width: "200px",
  },
  {
    key: "deadline",
    label: "تاریخ اتمام اشتراک",
    align: "center",
    width: "220px",
  },
  {
    key: "status",
    label: "وضعیت سرور",
    align: "center",
    width: "180px",
  },
];

export const LAB_PAGE = {
  TITLE: "مدیریت آزمایشگاه ها",
  ADD_BUTTON: "افزودن آزمایشگاه",
  EDIT_BUTTON: "ویرایش",
  DELETE_BUTTON: "حذف",
  DELETE_MODAL_TITLE: "حذف آزمایشگاه",
  MODAL_TITLE: "افزودن آزمایشگاه",
  MODAL_EDIT_TITLE: "ویرایش آزمایشگاه",
  MODAL_NAME_LABEL: "نام",
  MODAL_NAME_PLACEHOLDER: "نام آزمایشگاه را وارد کنید",
  MODAL_ABBREVIATION_LABEL: "کد اختصاری",
  MODAL_ABBREVIATION_PLACEHOLDER: "کد اختصاری آزمایشگاه را وارد کنید",
  MODAL_SUBMIT_BUTTON: "افزودن",
  MODAL_EDIT_SUBMIT_BUTTON: "ذخیره",
  MODAL_CANCEL_BUTTON: "انصراف",
};

export const CONFIRM_MODAL = {
  DEFAULT_TITLE: "تایید",
  SUBMIT_BUTTON: "تایید",
  CANCEL_BUTTON: "انصراف",
};

export const LAB_PAGE_DATA_TABLE_COLUMNS: Column[] = [
  { 
    key: "name", 
    label: "نام آزمایشگاه", 
    align: "right", 
    filterable: "search",
    filterQueryParam: "name",
    width: "325px",
  },
  { 
    key: "manager", 
    label: "مسئول", 
    align: "center", 
    filterable: "filter",
    filterQueryParam: "experts__user__last_name",
    filterValues: ["هاشمی", "محمدی", "علیی"],
    width: "160px",
  },
  { 
    key: "createdAt", 
    label: "تاریخ ساخت", 
    align: "center", 
    width: "158px",
  },
  { 
    key: "actions", 
    label: "اقدامات", 
    align: "center", 
    width: "164px",
  },
];

export const LAB_PAGE_MOCK_DATA: {
  id: number;
  name: string;
  manager: string;
  time: string;
  date: string;
}[] = Array.from({ length: 70 }, (_, i) => ({
  id: i + 1,
  key: `lab-${i + 1}`,
  name: "شیمی",
  manager: "هاشمی",
  time: "۱۴:۲۵",
  date: "۱۴۰۰/۰۵/۱۰",
}));
