"use server";

import { cookies } from "next/headers";
import { tokenKey } from "./token";

export async function getServerToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get(tokenKey)?.value;
  return token || null;
}
