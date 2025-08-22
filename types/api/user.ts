import { Plan, PlanPrice } from "../plan";

export interface GetUserInfoResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  type: "user" | "admin";
  phoneNumber: string;
  nationalId: string;
  verifiedAt: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
}

export interface UpdateUserProfileRequest {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  nationalId: string;
  uniId: string;
}

export interface UserTrackPayment {
  finalPrice: PlanPrice;
  plan: Plan;
}
