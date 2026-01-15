"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";
import { useRegister } from "../application/hooks/useRegisterHook";

const RegisterForm = () => {
    const {
        fields,
        roleSelectProps,
        isLoading,
        isSuccess,
        handleSubmit,
        handleGoogleSignIn,
    } = useRegister();

    return (
        <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" {...fields.firstName} required />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" {...fields.lastName} required />
                    </div>
                </div>

                <div className="space-y-1">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" {...fields.email} required />
                </div>

                <div className="space-y-1">
                    <Label htmlFor="phoneNo">Phone No</Label>
                    <Input id="phoneNo" {...fields.phoneNo} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <Label htmlFor="state">State</Label>
                        <Input id="state" {...fields.state} />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" {...fields.city} />
                    </div>
                </div>

                {/* <div className="space-y-1">
                    <Label>Role</Label>
                    <Select {...roleSelectProps}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="student">Student</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="superadmin">Super Admin</SelectItem>
                        </SelectContent>
                    </Select>
                </div> */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" {...fields.password} required />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <Input
                            id="confirmPassword"
                            type="password"
                            {...fields.confirmPassword}
                            required
                        />
                    </div>
                </div>

                {isSuccess && (
                    <p className="text-sm text-emerald-600">
                        Account created successfully
                    </p>
                )}

                <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                >
                    {isLoading ? "Creating account..." : "Register"}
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

export default RegisterForm;