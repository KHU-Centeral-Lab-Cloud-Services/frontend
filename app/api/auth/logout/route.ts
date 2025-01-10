import { API_MESSAGES } from "@/constants/ui";
import { getAuthCookieForHeader } from "@/lib/auth/token";

export function GET() {
  return new Response(JSON.stringify({ message: API_MESSAGES.LOGOUT }), {
    status: 200,
    headers: {
      "Set-Cookie": getAuthCookieForHeader(""),
    },
  });
}
