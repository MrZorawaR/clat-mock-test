"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

import {
    useUpdateUserDialog,
    UseUpdateUserDialogOptions,
} from "../application/useUpdateUser"; // ⬅️ adjust path

interface UpdateUserDialogProps
    extends Omit<UseUpdateUserDialogOptions, "onUpdated"> {
    open: boolean;
    onOpenChange: (open: boolean) => void;

    // keep same signature as before
    onUpdated?: (user: any) => void;
}

export function UpdateUserDialog({
    open,
    onOpenChange,
    onUpdated,
    ...logicProps
}: UpdateUserDialogProps) {
    const {
        firstName,
        lastName,
        emailVal,
        phoneNo,
        stateCode,
        city,
        states,
        cities,
        apiError,
        fieldErrors,
        isSubmitting,
        citiesLoading,
        handleSubmit,
        handlePhoneChange,
        handleStateChange,
        handleCityChange,
    } = useUpdateUserDialog({
        ...logicProps,
        onUpdated: (user) => {
            // let parent know
            onUpdated?.(user);
            // UI decision: close dialog on success
            onOpenChange(false);
        },
    });

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-lg rounded-xl p-0 shadow-xl">
                {/* Header */}
                <div className="px-6 pt-5 pb-3 border-b border-slate-200">
                    <DialogHeader className="space-y-1">
                        <DialogTitle className="text-lg font-semibold">
                            CLAT Exam Instructions
                        </DialogTitle>
                        <DialogDescription className="text-sm text-slate-600">
                            Please review and confirm your details before starting the test.
                        </DialogDescription>
                    </DialogHeader>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Body */}
                    <div className="px-6 py-4 space-y-4">
                        <div className="pt-1">
                            <p className="text-sm font-semibold text-slate-800 mb-2">
                                Your Details
                            </p>

                            {/* NAME ROW */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium text-slate-700">
                                        First name
                                    </Label>
                                    <Input
                                        value={firstName}
                                        disabled
                                        className="h-9 text-sm bg-slate-100"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium text-slate-700">
                                        Last name
                                    </Label>
                                    <Input
                                        value={lastName}
                                        disabled
                                        className="h-9 text-sm bg-slate-100"
                                    />
                                </div>
                            </div>

                            {/* EMAIL */}
                            <div className="space-y-1.5 mb-3">
                                <Label className="text-xs font-medium text-slate-700">
                                    Email
                                </Label>
                                <Input
                                    type="email"
                                    value={emailVal}
                                    disabled
                                    className="h-9 text-sm bg-slate-100"
                                />
                            </div>

                            {/* PHONE */}
                            <div className="space-y-1.5 mb-3">
                                <Label className="text-xs font-medium text-slate-700">
                                    Phone number <span className="text-red-500">*</span>
                                </Label>
                                <Input
                                    type="tel"
                                    value={phoneNo}
                                    onChange={(e) => handlePhoneChange(e.target.value)}
                                    placeholder="+91 9876543210"
                                    className={`h-9 text-sm ${fieldErrors.phoneNo ? "border-red-500" : ""
                                        }`}
                                />
                                {fieldErrors.phoneNo && (
                                    <p className="text-xs text-red-600 mt-1">
                                        {fieldErrors.phoneNo}
                                    </p>
                                )}
                            </div>

                            {/* STATE + CITY */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* STATE */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium text-slate-700">
                                        State <span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        value={stateCode}
                                        onValueChange={handleStateChange}
                                    >
                                        <SelectTrigger
                                            className={`h-9 min-w-0 max-w-full text-xs sm:text-sm truncate text-left ${fieldErrors.state ? "border-red-500" : ""
                                                }`}
                                        >
                                            <SelectValue placeholder="Select State" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {states.map((s) => (
                                                <SelectItem
                                                    key={s.code}
                                                    value={s.code}
                                                    className="text-xs sm:text-sm whitespace-normal wrap-break-word leading-snug py-1.5"
                                                >
                                                    {s.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {fieldErrors.state && (
                                        <p className="text-xs text-red-600 mt-1">
                                            {fieldErrors.state}
                                        </p>
                                    )}
                                </div>

                                {/* CITY */}
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium text-slate-700">
                                        City <span className="text-red-500">*</span>
                                    </Label>
                                    <Select
                                        value={city}
                                        onValueChange={handleCityChange}
                                        disabled={!stateCode || citiesLoading}
                                    >
                                        <SelectTrigger
                                            className={`h-9 min-w-0 max-w-full text-xs sm:text-sm truncate text-left ${fieldErrors.city ? "border-red-500" : ""
                                                }`}
                                        >
                                            <SelectValue
                                                placeholder={
                                                    !stateCode
                                                        ? "Select State first"
                                                        : citiesLoading
                                                            ? "Loading cities..."
                                                            : "Select City"
                                                }
                                            />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {cities.map((c) => (
                                                <SelectItem
                                                    key={c.name}
                                                    value={c.name}
                                                    className="text-xs sm:text-sm whitespace-normal wrap-break-word leading-snug py-1.5"
                                                >
                                                    {c.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {fieldErrors.city && (
                                        <p className="text-xs text-red-600 mt-1">
                                            {fieldErrors.city}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {apiError && (
                            <div className="mt-2 text-sm text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-md">
                                {apiError}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <DialogFooter className="px-6 pb-4 pt-2 flex justify-end gap-3">
                        <Link href="/" passHref>
                            <Button
                                type="button"
                                variant="outline"
                                className="border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                            >
                                Cancel
                            </Button>
                        </Link>
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="bg-[#0d6efd] hover:bg-[#0b5ed7] text-white px-5"
                        >
                            {isSubmitting ? "Saving..." : "I Agree, Start Test"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
