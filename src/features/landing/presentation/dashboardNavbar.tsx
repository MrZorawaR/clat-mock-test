"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function DashboardNavbar() {
    const { data } = useSession();
    const fullName = `${data?.user?.firstName || ""} ${data?.user?.lastName || ""}`.trim() || "Student";
    const email = data?.user?.email || "user@example.com";

    return (    
        <header className="w-full border-b border-gray-100 bg-white backdrop-blur-sm sticky top-0 z-40 px-5 py-2">
            <div className="mx-auto px-6 py-3 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-linear-to-br from-[#E7FFF5] to-[#EEF4FF] flex items-center justify-center shadow-sm">
                        {/* small logo mark */}
                        <span className="text-lg font-semibold text-[#2A6B5C]">CL</span>
                    </div>
                    <div className="text-lg font-bold font-sans text-gray-900 tracking-tight">CLATPrep</div>
                </Link>

                <div className="flex items-center gap-3">

                    <Popover>
                        <PopoverTrigger>
                            <Avatar className="h-9 w-9 ring-2 ring-gray-300">
                                <AvatarImage src="/user.png" />
                                <AvatarFallback>{fullName.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                        </PopoverTrigger>

                        <PopoverContent align="end" className="w-56 rounded-lg shadow-md border border-gray-100">
                            <div className="px-4 py-3">
                                <div className="text-sm font-medium text-gray-900">{fullName}</div>
                                <div className="text-xs text-gray-500 truncate">{email}</div>
                                <div className="mt-3">
                                    <button
                                        onClick={() => signOut()}
                                        className="w-full text-sm px-3 py-2 rounded-md bg-[#FF6A7A] text-white hover:brightness-95 transition"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        </PopoverContent>
                    </Popover>
                </div>
            </div>
        </header>
    );
}
