export const isDev: boolean = true && process.env.NODE_ENV === "development";

export const USE_MOCK_DATA =
  process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true" ||
  process.env.USE_MOCK_DATA === "true";

export const ROUTES = {
  HOME: "/",
  AUTH: {
    SIGNIN: "/auth/signin",
    SIGNUP: "/auth/signup",
  },
  SERVICES: {
    BASE: "/services",
    VPS: "/services/vps",
    SUPPORT: "/services/support",
  },
  ABOUT: "/about",
  BLOG: "/blog",
  VPS: { PRICE: "/vps/price", BUY: "/vps/buy" },
  USER_DASHBOARD: {
    ROOT: "/user/dashboard/buy",
    PROFILE: "/user/dashboard/profile",
    MY_VPS: "/user/dashboard/vps",
    REQUEST: "/user/dashboard/request",
    BUY: "/user/dashboard/buy",
    BUY_CHOSEN_PLAN_PREFIX: "/user/dashboard/buy/",
    BUY_TRACK_PAYMENT: "/user/dashboard/buy/track-payment",
  },
  ADMIN_DASHBOARD: {
    ROOT: "/admin/dashboard",
    CUSTOMERS: "/admin/dashboard/customers",
    SERVICES: "/admin/dashboard/services",
    CREATE_SERVICE: "/admin/dashboard/services/create",
    REQUESTS: "/admin/dashboard/requests",
    STAFF: "/admin/dashboard/staff",
    LABS: "/admin/dashboard/labs",
    NOTIFICATIONS: "/admin/dashboard/notifications",
    ALL_VPS: "/admin/dashboard/vps",
    CREATE_VPS: "/admin/dashboard/vps/create",
    EDIT_VPS_BASE: "/admin/dashboard/vps/edit/",
},
};

export const AUTH_CONFIG = {
  PASSWORD: { MIN_LENGTH: 8 },
  OTP: { LENGTH: 6 },
};

export const API_URLS = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/login",
    VERIFY: "/auth/verify",
    NEXT_SIGNIN: "api/auth/signin",
    NEXT_VERIFY_OTP: "api/auth/verify",
    NEXT_LOGOUT: "api/auth/logout",
  },
  USER: {
    GET_INFO: "/user",
    SIGNUP_COMPLETE: "/user/complete-signUp",
    SERVER_FORM_REQ: "/user/update",
    UPDATE_PROFILE: "/user/update",
  },
  SERVICE: {
    GET_ALL: "/service",
    GET_ONE_BASE: "/service/",
  },
  PURCHASE: {
    CREATE_PURCHASE: "/purchase",
    GET_ALL_PURCHASES: "/purchase",
    GET_SINGLE_PURCHASE_BASE_URL: "/purchase",
  },
  ADMIN: {
    VPS: {
      CREATE: "/admin/service",
      GET_ALL: "/admin/service",
      GET_ONE_BASE: "/admin/service/",
      EDIT_BASE: "/admin/service/",
      DELETE_BASE: "/admin/service/",
    },
    SERVICES: {
      GET_ALL: "/services/",
      CREATE: "/services/",
      UPDATE_BASE: "/services/",
      CREATORS: "/services/creators/"
},
  LABS: {
      GET_ALL: "/labs/",
},
  },
};
