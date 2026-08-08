import { Plan, PlanPrice } from "../plan";

/**
 * Customer/user types shown on sign-up. Values are the contract sent to the
 * backend. `faculty` and `student` are خوارزمی-internal and require an id
 * (`uniId` / `studentId`); `individual` and `legal` do not.
 */
export enum CustomerType {
  FACULTY = "faculty",
  STUDENT = "student",
  INDIVIDUAL = "individual",
  LEGAL = "legal",
}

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
  phoneNumber?: string;
  nationalId?: string;
  // --- Sign-up seam ---
  // The backend currently persists only the fields above (extras are stripped
  // by its whitelist ValidationPipe). `customerType` / `uniId` / `studentId`
  // are the intended contract and await backend support.
  customerType?: CustomerType;
  uniId?: string;
  studentId?: string;
}

/** Body for PUT /user/complete-signUp (sets the password). */
export interface CompleteSignUpRequest {
  password: string;
  confirmPassword: string;
}

export interface UserTrackPayment {
  finalPrice: PlanPrice;
  plan: Plan;
}
