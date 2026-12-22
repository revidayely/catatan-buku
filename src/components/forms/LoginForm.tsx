import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../../schemas/auth.schema";
import type { LoginFormData } from "../../schemas/auth.schema";

import { useLogin } from "../../hooks/useLogin";

import { getApiErrorMessage } from "../../utils/api-error";


export function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const loginMutation = useLogin();

    const onSubmit = (values: LoginFormData) =>{
        loginMutation.mutate(values);
    };

    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-4 py-10">
          <div className="w-full max-w-md border border-[#E5E1D8] bg-white p-6 sm:p-9">
              <p className="mb-7 font-serif text-sm font-bold tracking-[0.2em] text-[#A66A50]">
                  Catatan Buku
              </p>
              <h1 className="font-serif text-3xl font-normal leading-tight text-[#292820]">
                  Selamat datang kembali.
              </h1>
              <p className="mt-2 text-sm text-[#777469]">
                  Login ke Catatan Buku untuk membuka koleksi Anda.
              </p>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
                  <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#292820]">
                          Email
                      </label>

                      <input
                          {...register("email")}
                          type="email"
                          placeholder="Masukkan email"
                          className="min-h-11 w-full rounded-sm border border-[#E5E1D8] bg-white px-3 py-2 text-sm text-[#292820] placeholder:text-[#A49F93] focus:border-[#59634A] focus:outline-none focus:ring-2 focus:ring-[#59634A]/15"
                      />

                      {errors.email && (
                          <p className="mt-1 text-sm text-red-700">
                              {errors.email.message}
                          </p>
                      )}
                  </div>

                  <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#292820]">
                          Password
                      </label>

                      <input
                          {...register("password")}
                          type="password"
                          placeholder="Masukkan password"
                          className="min-h-11 w-full rounded-sm border border-[#E5E1D8] bg-white px-3 py-2 text-sm text-[#292820] placeholder:text-[#A49F93] focus:border-[#59634A] focus:outline-none focus:ring-2 focus:ring-[#59634A]/15"
                      />

                      {errors.password && (
                          <p className="mt-1 text-sm text-red-700">
                              {errors.password.message}
                          </p>
                      )}
                  </div>

                  <button
                      type="submit"
                      disabled={loginMutation.isPending}
                      className="min-h-11 w-full rounded-sm bg-[#59634A] px-4 text-sm font-medium text-white transition-colors hover:bg-[#48523B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59634A] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                      {loginMutation.isPending ? "Memproses..." : "Login"}
                  </button>

                  {loginMutation.isError && (
                      <p className="border-l-2 border-red-700 pl-3 text-sm text-red-700">
                          {getApiErrorMessage(loginMutation.error)}
                      </p>
                  )}
              </form>
          </div>
      </main>
  );
}