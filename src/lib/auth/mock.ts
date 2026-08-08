import { getAuthCookieForHeader } from "./token";

// DEV ONLY. When NEXT_PUBLIC_MOCK_AUTH=true, the auth API routes fall back to a
// fake success if the real backend call fails — so sign-up / login can be
// clicked through to the dashboard before the backend endpoints exist. The real
// call is always attempted first, so once the backend ships these endpoints the
// mock never triggers. Set the flag to false (or remove it) to disable.
export const MOCK_AUTH = process.env.NEXT_PUBLIC_MOCK_AUTH === "true";

// A structurally-valid (unsigned) JWT so middleware's jwtDecode() can read it.
// Not verifiable by the backend — for local UI testing only.
export function makeMockToken(): string {
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const payload = {
    userId: "mock-user",
    role: "user",
    type: "user",
    mock: true,
    iat: Math.floor(Date.now() / 1000),
  };
  return `${b64({ alg: "none", typ: "JWT" })}.${b64(payload)}.mock`;
}

/** 200 response carrying a token + auth cookie (real or mock). */
export function tokenResponse(token: string, message: string) {
  return new Response(JSON.stringify({ message, data: { token } }), {
    status: 200,
    headers: { "Set-Cookie": getAuthCookieForHeader(token) },
  });
}
