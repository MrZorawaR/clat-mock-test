"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
  createdAt: string;
  totalAttempts: number;
  avgScore: number;
  name?: string;
};

export const columns: ColumnDef<User>[] = [
    {
    id: "sno",
    header: "S.No",
    cell: ({ row }) => <span className="text-zinc-500 font-medium">{row.index + 1}</span>,
  },
  {
    accessorKey: "fullName",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="-ml-4 hover:bg-zinc-50 text-zinc-500 font-semibold"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Name
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const firstName = row.original.firstName || "";
      const lastName = row.original.lastName || "";
      const fullName = (row.original.name || `${firstName} ${lastName}`).trim();
      const displayName = fullName || "User";
      const initial = displayName.charAt(0).toUpperCase();

      return (
        <div className="flex items-center gap-3 py-1">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-700 font-bold text-sm border border-indigo-50 shadow-sm shrink-0">
                {initial}
            </div>
            <div className="flex flex-col justify-center">
                <span className="font-semibold text-zinc-900 leading-tight">{displayName}</span>
            </div>
        </div>
      );
    },
  },

  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <span className="text-zinc-600 font-medium">{row.original.email}</span>,
  },

  {
    accessorKey: "phoneNo",
    header: "Phone",
    cell: ({ row }) => (
        <span className="text-zinc-500 text-xs font-mono bg-zinc-50 px-2 py-1 rounded-md border border-zinc-100">
            {row.original.phoneNo || "-"}
        </span>
    )
  },

  {
    accessorKey: "createdAt",
    header: "Registered On",
    cell: ({ row }) => {
      const raw = row.original.createdAt;
      if (!raw) return <span className="text-zinc-400">-</span>;

      const date = new Date(raw);
      if (isNaN(date.getTime())) return <span className="text-zinc-400">-</span>;

      return (
        <div className="flex flex-col">
             <span className="text-zinc-700 font-medium text-sm">
                {date.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
             </span>
             <span className="text-zinc-400 text-xs">
                {date.toLocaleString("en-IN", { hour: "2-digit", minute: "2-digit" })}
             </span>
        </div>
      );
    },
  },

  {
    accessorKey: "totalAttempts",
    header: "Attempts",
    cell: ({ row }) => (
        <div className="pl-4">
             <span className="inline-flex items-center justify-center min-w-[2rem] h-6 px-2 rounded-full bg-zinc-100 text-zinc-600 text-xs font-bold">
                 {row.original.totalAttempts ?? 0}
             </span>
        </div>
    ),
  },

  {
    accessorKey: "avgScore",
    header: "Avg Score",
    cell: ({ row }) => {
        const score = Number(row.original.avgScore ?? 0);
        let colorClass = "bg-red-50 text-red-700 border-red-100";
        if (score > 70) colorClass = "bg-emerald-50 text-emerald-700 border-emerald-100";
        else if (score > 40) colorClass = "bg-orange-50 text-orange-700 border-orange-100";

        return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${colorClass}`}>
                {score}%
            </span>
        );
    },
  },
];
