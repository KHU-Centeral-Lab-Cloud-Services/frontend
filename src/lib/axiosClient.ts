import axios, { InternalAxiosRequestConfig } from "axios";
import { getToken } from "@/src/lib/auth/token";

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Cache-Control": "no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    Expires: "0",
  },
});

axiosClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  if (config.headers?.["use-cache"]) {
    delete config.headers["Cache-Control"];
    delete config.headers["Pragma"];
    delete config.headers["Expires"];
  }

  const token = (await getToken()) || process.env.NEXT_PUBLIC_DEV_JWT;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default axiosClient;