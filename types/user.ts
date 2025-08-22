import { GetUserInfoResponse } from "./api/user";

export class User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  type: "user" | "admin";
  phoneNumber: string;
  nationalId: string;
  verifiedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;

  constructor(data: GetUserInfoResponse) {
    this.id = data.id;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.email = data.email;
    this.password = data.password;
    this.type = data.type;
    this.phoneNumber = data.phoneNumber;
    this.nationalId = data.nationalId;
    this.verifiedAt = data.verifiedAt ? new Date(data.verifiedAt) : null;
    this.createdAt = new Date(data.createdAt);
    this.updatedAt = new Date(data.updatedAt);
    this.deletedAt = new Date(data.deletedAt);
  }

  get isVerified(): boolean {
    return this.verifiedAt != null;
  }

  get hasFilledServerReqForm(): boolean {
    return this.nationalId != null;
  }

  get isAdmin(): boolean {
    return this.type === "admin";
  }
}
