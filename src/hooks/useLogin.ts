import { useMutation } from "@tanstack/react-query";

import { login } from "../services/auth.service";
import { useAuthStore } from "../stores/auth.store";

import type { ILoginRequest } from "../types/auth";

export function useLogin() {
    const setToken =useAuthStore((state) =>state.setToken)

    return useMutation({
        mutationFn: (payload: ILoginRequest) => login(payload),

        onSuccess: (Response) => {
            if (Response.data) {
                setToken(Response.data.accessToken)
            }
        },
    })
}