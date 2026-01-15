"use client";

import { FormEvent, ChangeEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
    loginUserService,
    googleSignInService,
    LoginInput,
} from "../../services/loginService";
import { toast } from "sonner";

type LoginValues = {
    email: string;
    password: string;
};

export const useLogin = () => {
    const router = useRouter();

    const [values, setValues] = useState<LoginValues>({
        email: "",
        password: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleInputChange =
        (field: keyof LoginValues) =>
            (e: ChangeEvent<HTMLInputElement>) => {
                setValues(prev => ({ ...prev, [field]: e.target.value }));
            };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setIsSuccess(false);

        if (!values.email || !values.password) {
            const message = "Email and password are required";
            setError(message);
            toast.error(message);
            return;
        }

        setIsLoading(true);

        const payload: LoginInput = {
            email: values.email,
            password: values.password,
        };

        const result = await loginUserService(payload);

        if (!result.ok) {
            let message = result.error ?? "Unable to log in";

            if (result.status === 401) {
                message = "Invalid email or password.";
            } else if (result.status >= 500) {
                message = "Something went wrong on our side. Please try again later.";
            }

            setError(message);
            toast.error(message);
            setIsSuccess(false);
        } else {
            setIsSuccess(true);
            toast.success("Logged in successfully");
            router.push("/");
        }

        setIsLoading(false);
    };

    const handleGoogleSignIn = async () => {
        await googleSignInService();
    };

    const fields = {
        email: {
            value: values.email,
            onChange: handleInputChange("email"),
        },
        password: {
            value: values.password,
            onChange: handleInputChange("password"),
        },
    };

    return {
        fields,
        isLoading,
        error,
        isSuccess,
        handleSubmit,
        handleGoogleSignIn,
    };
};