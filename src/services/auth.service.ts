import { api } from "./api";

import type { IResponseEntity } from "../types/api";
import type { ILoginRequest, ILoginResponse } from "../types/auth";

export async function login(
    payload: ILoginRequest
): Promise<IResponseEntity<ILoginResponse>> {
    const response = await api.post<
        IResponseEntity<ILoginResponse>
    >("/auth/login", payload);

    return response.data;
}