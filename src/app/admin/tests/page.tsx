"use client";

import { useEffect, useState } from "react";
import TestTable from "@/features/admin/presentation/testTable";
import { TestAttempt } from "@/features/admin/presentation/testColumns";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Loader2, FileCheck } from "lucide-react";

// Animation variants
const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const item: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.4 } }
};

export default function TestsPage() {
    const [tests, setTests] = useState<TestAttempt[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTests = async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/test-attempts", { cache: "no-store" });
            const data = await res.json();
            setTests(data);
        } catch (err) {
            console.error("Error fetching tests:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTests();
    }, []);

    return (
        <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-[1600px] mx-auto space-y-8 p-4 md:p-8 min-h-screen"
        >
            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                     <div className="h-8 w-1 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full"></div>
                     <h1 className="text-4xl font-black tracking-tight text-slate-900">
                       Test Attempts
                     </h1>
                  </div>
                  <p className="text-slate-500 text-lg ml-3">Track student performance and detailed test results.</p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600 flex items-center gap-2">
                        <FileCheck className="h-4 w-4 text-indigo-600" />
                        Total Attempts: <span className="text-indigo-600 font-bold">{tests.length}</span>
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <motion.div variants={item}>
                <AnimatePresence mode="wait">
                    {loading ? (
                         <motion.div 
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-32 text-slate-400"
                        >
                            <Loader2 className="h-12 w-12 animate-spin text-indigo-500 mb-4" />
                            <p className="text-lg font-medium">Loading attempts...</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="table"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <TestTable data={tests} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </motion.div>
    );
}
