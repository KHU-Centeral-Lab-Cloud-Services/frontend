import axiosClient from "../lib/axiosClient";

export const authService = {
  async login(email: string, password: string) {
    try {
      const response = await axiosClient.post("/auth/login", { email, password });
      return response.data;
    } catch (error) {
      throw error;
    }
   },
   async logout() {
    try {
      const response = await axiosClient.post("/auth/logout");
      return response.data;
    } catch (error) {
      throw error;
    }
   },
   async signup(email: string, captcha: string) {
    try {
      const response = await axiosClient.post("/auth/signup", { email, captcha });
      return response.data;
    } catch (error) {
      throw error;
    }
   },
   async verifyOtp(temporaryToken: string,  code: string) {
    try {
      const response = await axiosClient.post("/auth/verify", { temporaryToken, code });
      return response.data;
    } catch (error) {
      throw error;
    }
   },
   async createUser(name: string, password: string) {
    try {
      const response = await axiosClient.post("/auth/users", { name, password });
      return response.data;
    } catch (error) {
      throw error;
    }
   },
   async forgotPassword(email: string, captcha: string) {
      try {
         const response = await axiosClient.post("/auth/forgot-password", { email, captcha });
         return response.data;
      } catch (error) {
         throw error;
      }
   },
   async getCaptcha() {
      try {
         const response = await axiosClient.get("/auth/captcha");
         return response.data;
      } catch (error) {
         throw error;
      }
   },
}