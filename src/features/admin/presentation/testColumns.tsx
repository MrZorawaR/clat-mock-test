"use client";

import { Button } from "@/components/ui/button";
import { formatISTFix } from "@/lib/helper";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { Eye } from "lucide-react";

export type TestAttempt = {
  attempt_id: number;
  user_id: number;
  name: string;
  email: string;
  score: number;
  total: number;
  created_at: string;
};

export const testColumns: ColumnDef<TestAttempt>[] = [
  {
    id: "sno",
    header: "S.No",
    cell: ({ row }) => <span className="text-slate-500 font-medium">{row.index + 1}</span>,
  },
  {
    accessorKey: "name",
    header: "User",
    cell: ({ row }) => {
        const name = row.original.name || "User";
        const initial = name.charAt(0).toUpperCase();
        return (
            <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-indigo-700 font-bold text-sm border border-indigo-50 shadow-sm">
                    {initial}
                </div>
                <div className="flex flex-col">
                    <span className="font-semibold text-slate-800 leading-tight">{name}</span>
                    <span className="text-[11px] text-slate-400 font-medium">ID: {row.original.user_id}</span>
                </div>
            </div>
        )
    }
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <span className="text-slate-600 font-medium">{row.original.email}</span>,
  },
  {
    accessorKey: "score",
    header: "Score",
    cell: ({ row }) => {
        const score = row.original.score;
        const total = row.original.total;
        const percentage = total > 0 ? (score / total) * 100 : 0;
        
        let colorClass = "bg-rose-50 text-rose-700 border-rose-100";
        if (percentage >= 70) colorClass = "bg-emerald-50 text-emerald-700 border-emerald-100";
        else if (percentage >= 40) colorClass = "bg-amber-50 text-amber-700 border-amber-100";

        return (
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${colorClass}`}>
                {score} / {total}
            </span>
        )
    }
  },
  {
    accessorKey: "created_at",
    header: "Date",
    cell: ({ row }) => {
      const raw = row.getValue("created_at") as string;
      return (
         <span className="text-slate-500 text-xs font-mono bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
           {formatISTFix(raw)}
         </span>
      );
    },
  },
  {
    id: "view",
    header: "Action",
    cell: ({ row }) => {
      const id = row.original.attempt_id;
      return (
        <Link href={`/admin/tests/view?attemptId=${id}`}>
          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg">
             <Eye className="h-4 w-4" />
          </Button>
        </Link>
      );
    },
  },
];