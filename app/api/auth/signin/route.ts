import { API_URLS } from "@/constants/config";
import { MOCK_AUTH, makeMockToken, tokenResponse } from "@/src/lib/auth/mock";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { PasswordSignInRequest, SignInResponse } from "@/types/api/auth";

// Login by National ID + password. Forwards to the backend and sets the auth
// cookie on success. Falls back to a mock success when MOCK_AUTH is on and the
// real call fails (see lib/auth/mock.ts) — the real call is always attempted
// first, so this is a no-op once the backend supports National-ID login.
export async function POST(req: Request) {
  const { nationalId, password } = await req.json();

  return await sendApiRequest<PasswordSignInRequest, SignInResponse>(
    {
      url: API_URLS.AUTH.LOGIN,
      method: "post",
      data: {
        nationalId,
        password,
      },
    },
    ({ data, message }) => {
      if (MOCK_AUTH) {
        return tokenResponse(makeMockToken(), "ورود آزمایشی (mock) با موفقیت انجام شد");
      }
      return new Response(JSON.stringify({ data, message }), { status: 401 });
    },
    ({ responseData, message }) => tokenResponse(responseData.token, message)
  );
}
