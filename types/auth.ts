export interface StoredUser {
  id: number;
  firstName: string | null;
  lastName: string | null;
  email: string;
  type: "admin" | "user";
}
