"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "../application/hooks/useLoginHook";

const LoginForm = () => {
    const {
        fields,
        isLoading,
        isSuccess,
        handleSubmit,
        handleGoogleSignIn,
    } = useLogin();

    return (
        <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" {...fields.email} required />
                </div>

                <div className="space-y-1">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" {...fields.password} required />
                </div>

                {isSuccess && (
                    <p className="text-sm text-emerald-600">
                        Logged in successfully
                    </p>
                )}

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                >
                    {isLoading ? "Logging in..." : "Log in"}
                </Button>
            </form>

            <div className="flex items-center gap-2">
                <div className="h-px flex-1 bg-border" />
                <span className="text-xs text-muted-foreground">or</span>
                <div className="h-px flex-1 bg-border" />
            </div>

            <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleGoogleSignIn}
            >
                Continue with Google
            </Button>
        </div>
    );
};

export default LoginForm;