"use client";

import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardNavbar from "@/features/landing/presentation/dashboardNavbar";
import { formatISTFix } from "@/lib/helper";
import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";

// -------- NEW COMPONENT --------
export default function AttemptsSection() {
    const { data: session } = useSession();
    const [attempts, setAttempts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const userId = session?.user?.id;
    async function loadAttempts() {
        try {
            setLoading(true);
            const res = await fetch(`/api/user/attempts?userId=${userId}`, {
                cache: "no-store",
            });

            const data = await res.json();
            setAttempts(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (userId) loadAttempts();
    }, [userId]);

    return (
        <div className="min-h-screen bg-[#E8EDF6]">
            <DashboardNavbar />
            <div className="p-6 md:p-8 ">
                <div className="flex items-center justify-between mb-6">

                <h3 className="text-xl font-semibold mb-4 text-gray-800">
                    Your Test Attempts
                </h3>
                <Link href="/" className="mt-4 inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
                            Back to Home
                        </Link>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-10 gap-3">
                        <Spinner className="h-8 w-8" />

                        <p className="text-sm text-gray-500 animate-pulse tracking-wide">
                            Loading attempts...
                        </p>

                        <div className="w-28 h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full w-1/2 bg-blue-500 animate-loading-bar"></div>
                        </div>
                    </div>
                ) : attempts.length === 0 ? (
                    <>
                        <p className="text-gray-500">No attempts found.</p>
                        
                    </>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {attempts.map((a) => (
                            <div
                                key={a.attemptId}
                                className="p-4 border border-gray-200 rounded-lg flex justify-between items-center bg-[#F8FAFF]"
                            >
                                <div>
                                    <p className="text-sm text-gray-600">
                                        {formatISTFix(a.createdAt)}
                                    </p>

                                    <p className="mt-1 font-medium text-gray-900">
                                        Score: {a.score} / {a.total}
                                    </p>
                                </div>

                                <button
                                    onClick={() =>
                                        router.push(`/quiz/view?attemptId=${a.attemptId}`)
                                    }
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
                                >
                                    View Result
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
