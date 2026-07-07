import { API_URLS } from "@/constants/config";
import { MOCK_AUTH, makeMockToken, tokenResponse } from "@/src/lib/auth/mock";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { SignInResponse, SignUpRequest } from "@/types/api/auth";

// Registration (no OTP). Forwards the sign-up payload to the backend and, on
// success, sets the auth cookie so middleware treats the user as logged in.
// Falls back to a mock success when MOCK_AUTH is on and the real call fails
// (see lib/auth/mock.ts). Endpoint/payload are provisional — confirm with API docs.
export async function POST(req: Request) {
  const body = (await req.json()) as SignUpRequest;

  return await sendApiRequest<SignUpRequest, SignInResponse>(
    {
      url: API_URLS.AUTH.REGISTER,
      method: "post",
      data: body,
    },
    ({ data, message }) => {
      if (MOCK_AUTH) {
        return tokenResponse(makeMockToken(), "ثبت نام آزمایشی (mock) با موفقیت انجام شد");
      }
      return new Response(JSON.stringify({ data, message }), { status: 401 });
    },
    ({ responseData, message }) => tokenResponse(responseData.token, message)
  );
}
