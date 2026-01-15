"use client";

import { signIn } from "next-auth/react";

export type RegisterInput = {
    name: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNo: string;
    state: string;
    city: string;
    role: string;
    password: string;
};

export type RegisterResult = {
    ok: boolean;
    status: number;
    error?: string;
};

export const registerUserService = async (data: RegisterInput): Promise<RegisterResult> => {
    try {
        const res = await fetch("/api/user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const json = await res.json().catch(() => null);

        if (!res.ok) {
            let error = json?.error || "Unable to register";

            if (res.status === 409) {
                error = "USER_ALREADY_EXISTS";
            }

            return {
                ok: false,
                status: res.status,
                error,
            };
        }

        const signInResult = await signIn("credentials", {
            redirect: false,
            email: data.email,
            password: data.password,
        });

        if (!signInResult || signInResult.error) {
            return {
                ok: false,
                status: signInResult?.status ?? 401,
                error: signInResult?.error ?? "Unable to sign in after registration",
            };
        }

        return {
            ok: true,
            status: signInResult.status ?? 200,
        };
    } catch (e) {
        return {
            ok: false,
            status: 500,
            error: "Something went wrong. Please try again.",
        };
    }
};

export const googleSignInService = async () => {
    const result = await signIn("google", {
        callbackUrl: "/",
    });
    return result;
};