import { API_URLS } from "@/constants/config";
import { getAuthCookieForHeader } from "@/src/lib/auth/token";
import { sendApiRequest } from "@/src/lib/requestHelper";
import { OtpSignInRequest, SignInResponse } from "@/types/api/auth";

export async function POST(req: Request) {
  const { secret, identifier, code } = await req.json();

  console.log("salam");
  // Make a request to your external API to authenticate the user
  return await sendApiRequest<OtpSignInRequest, SignInResponse>(
    {
      url: API_URLS.AUTH.VERIFY,
      method: "post",
      data: {
        code,
        identifier,
        secret,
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
