import { tokenKey } from "./token";

export function getClientToken(): string | null {
  if (typeof window === "undefined") {
    throw new Error("getClientToken called on the server");
  }

  return localStorage.getItem(tokenKey);
}
