"use client";

import { signIn } from "next-auth/react";

export type LoginInput = {
    email: string;
    password: string;
};

export type LoginResult = {
    ok: boolean;
    status: number;
    error?: string;
    url?: string | null;
};

export const loginUserService = async (data: LoginInput): Promise<LoginResult> => {
    try {
        const result = await signIn("credentials", {
            redirect: false,
            email: data.email,
            password: data.password,
        });

        if (!result) {
            return {
                ok: false,
                status: 500,
                error: "Unable to log in",
                url: null,
            };
        }

        return {
            ok: !result.error,
            status: result.status ?? (result.error ? 401 : 200),
            error: result.error ?? undefined,
            url: result.url ?? null,
        };
    } catch (e) {
        return {
            ok: false,
            status: 500,
            error: "Something went wrong. Please try again.",
            url: null,
        };
    }
};

export const googleSignInService = async () => {
    const result = await signIn("google", {
        callbackUrl: "/",
    });
    return result;
};