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
  createdAt: string;
  updatedAt: string;
  deletedAt: string;

  constructor(data: GetUserInfoResponse) {
    this.id = data.id;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.email = data.email;
    this.password = data.password;
    this.type = data.type;
    this.phoneNumber = data.phoneNumber;
    this.nationalId = data.nationalId;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
    this.deletedAt = data.deletedAt;
  }

  get isVerified(): boolean {
    return true;
  }

  get isAdmin(): boolean {
    return this.type === "admin";
  }
}
