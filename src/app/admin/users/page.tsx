"use client";

import { useEffect, useState } from "react";
import UserTable from "@/features/admin/presentation/userTable";
import DateRangePicker from "@/components/dateRangePicker";
import { Search, Download, Users, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence, Variants } from "framer-motion";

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

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [dateRange, setDateRange] = useState({
    from: undefined as Date | undefined,
    to: undefined as Date | undefined,
  });

  const loadUsers = async () => {
    try {
      setLoading(true);

      const params = new URLSearchParams();

      if (dateRange.from) params.set("from", dateRange.from.toISOString());
      if (dateRange.to) params.set("to", dateRange.to.toISOString());

      const res = await fetch(`/api/users?${params.toString()}`, {
        method: "GET",
        cache: "no-store",
      });

      const data = await res.json();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading users", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [dateRange]);

  const filtered = users.filter((u) => {
    if (u.role !== "student") return false;

    const s = search.toLowerCase();

    return (
      (u.firstName + " " + u.lastName).toLowerCase().includes(s) ||
      u.email?.toLowerCase().includes(s) ||
      u.phoneNo?.toLowerCase().includes(s) ||
      u.state?.toLowerCase().includes(s) ||
      u.city?.toLowerCase().includes(s)
    );
  });

  const downloadCSV = () => {
    const params = new URLSearchParams();

    if (dateRange.from) params.set("from", dateRange.from.toISOString());
    if (dateRange.to) params.set("to", dateRange.to.toISOString());

    window.location.href = `/api/users/export?${params.toString()}`;
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-[1600px] mx-auto space-y-8 p-4 md:p-8 min-h-screen"
    >
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <div className="h-8 w-1 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full"></div>
             <h1 className="text-4xl font-black tracking-tight text-slate-900">
               Student Users
             </h1>
          </div>
          <p className="text-slate-500 text-lg ml-3">View and manage registered students and their details.</p>
        </div>
        
        <div className="flex items-center gap-2">
            <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600 flex items-center gap-2">
                <Users className="h-4 w-4 text-indigo-600" />
                Total Students: <span className="text-indigo-600 font-bold">{filtered.length}</span>
            </div>
        </div>
      </div>

      {/* FILTER & ACTIONS BAR */}
      <motion.div 
        variants={item}
        className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow shadow-slate-200/40 sticky top-4 z-10"
      >
        <div className="flex flex-col xl:flex-row gap-4 justify-between items-stretch xl:items-center">
            {/* SEARCH */}
            <div className="relative group flex-1 max-w-md">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-500 -z-10"></div>
                <div className="relative flex items-center bg-white rounded-xl border border-slate-200 group-focus-within:border-transparent transition-all overflow-hidden">
                    <div className="pl-4 text-slate-400">
                        <Search size={20} />
                    </div>
                    <Input
                        placeholder="Search by name, email, or phone..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border-0 focus-visible:ring-0 h-12 text-base bg-transparent placeholder:text-slate-400"
                    />
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                {/* DATE PICKER WRAPPER */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                    <DateRangePicker value={dateRange} onChange={setDateRange} />
                </div>

                <div className="hidden md:block w-px bg-slate-200 h-10 mx-2"></div>

                {/* DOWNLOAD BUTTON */}
                <Button 
                    onClick={downloadCSV} 
                    className="h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-6 font-medium shadow-lg shadow-slate-200 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                    <Download className="mr-2 h-4 w-4" />
                    Export CSV
                </Button>
            </div>
        </div>
      </motion.div>

      {/* TABLE CONTENT */}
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
                <p className="text-lg font-medium">Loading user data...</p>
            </motion.div>
          ) : (
            <motion.div 
                key="table"
                variants={item}
                initial="hidden"
                animate="show"
            >
                <UserTable data={filtered} />
            </motion.div>
          )}
      </AnimatePresence>
    </motion.div>
  );
}
