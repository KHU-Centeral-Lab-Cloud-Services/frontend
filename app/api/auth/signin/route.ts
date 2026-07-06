import { API_URLS } from "@/constants/config";
import { getAuthCookieForHeader } from "@/src/lib/auth/token";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { PasswordSignInRequest, SignInResponse } from "@/types/api/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  return await sendApiRequest<PasswordSignInRequest, SignInResponse>(
    {
      url: API_URLS.AUTH.LOGIN,
      method: "post",
      data: {
        email,
        password,
      },
    },
    ({ data, message }) =>
      new Response(JSON.stringify({ data, message }), {
        status: 401,
      }),
    ({ responseData, message }) => {
      const { token } = responseData; // Assuming the API returns a JWT token

      return new Response(JSON.stringify({ message, data: responseData }), {
        status: 200,
        headers: {
          "Set-Cookie": getAuthCookieForHeader(token),
        },
      });
    },
  );
}
