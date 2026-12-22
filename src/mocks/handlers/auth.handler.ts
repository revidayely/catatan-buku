import { http, HttpResponse } from "msw";

import type { IResponseEntity } from "../../types/api";

interface ILoginRequest {
  email: string;
  password: string;
}

interface ILoginResponse {
  accessToken: string;
}

export const authHandler = [
  http.post<never, ILoginRequest>(
    "http://localhost:5173/auth/login",
    async ({ request }) => {
      const body = await request.json();

      if (
        body.email !== "tester@example.com" ||
        body.password !== "password123"
      ) {
        return HttpResponse.json<IResponseEntity<never>>(
          {
            code: 401,
            status: false,
            message: "Email atau password salah",
          },
          { status: 401 }
        );
      }

      return HttpResponse.json<
        IResponseEntity<ILoginResponse>
      >({
        code: 200,
        status: true,
        message: "Berhasil",
        data: {
          accessToken: "mock-access-token-123",
        },
      });
    }
  ),
];