"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { CheckCircle2, XCircle, AlertCircle, User, Mail, Award, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// --- ANIMATION VARIANTS ---
const containerVar: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

const cardVar: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: { 
    y: 0, 
    opacity: 1, 
    transition: { 
      type: "spring", 
      bounce: 0.25,
      duration: 0.5 
    } 
  }
};

export default function TestPreviewPage() {
  const search = useSearchParams();
  const attemptId = search.get("attemptId");

  return <Preview attemptId={attemptId} key={attemptId} />;
}

function Preview({ attemptId }: { attemptId: string | null }) {
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState<any[]>([]);

  const fetchAttempt = async () => {
    if (!attemptId) return;

    setLoading(true);
    const res = await fetch(`/api/test-attempts/single?id=${attemptId}`, {
      cache: "no-store",
    });
    const data = await res.json();
    setAttempt(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAttempt();
  }, [attemptId]);

  if (loading) {
     return (
        <div className="flex h-screen w-full items-center justify-center bg-slate-50">
             <div className="flex flex-col items-center gap-2">
                 <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
                 <p className="text-sm font-medium text-slate-500 animate-pulse">Fetching results...</p>
             </div>
        </div>
     );
  }

  if (!attempt.length) {
     return (
        <div className="flex h-screen w-full items-center justify-center bg-slate-50">
             <div className="text-center">
                 <h2 className="text-2xl font-bold text-slate-800">No Attempt Found</h2>
                 <p className="text-slate-500 mb-4">This test attempt does not exist or has been deleted.</p>
                 <Link href="/admin/tests">
                    <Button>Go Back</Button>
                 </Link>
             </div>
        </div>
     );
  }

  const user = attempt[0];
  const scorePercent = user.total > 0 ? (user.score / user.total) * 100 : 0;

  return (
    <motion.div 
      variants={containerVar}
      initial="hidden"
      animate="show"
      className="max-w-[1600px] mx-auto px-6 py-10 space-y-8 md:p-8 min-h-screen"
    >
      {/* HEADER WITH BREADCRUMB STYLE BACK BUTTON */}
      <motion.div variants={cardVar} className="flex flex-col gap-4">
        <Link 
            href="/admin/tests" 
            className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors w-fit group"
        >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to All Attempts
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
                <h1 className="text-4xl font-black tracking-tight text-slate-900 mb-2">Test Report</h1>
                <p className="text-slate-500 text-lg">Detailed analysis of student performance and answers.</p>
            </div>
            
            <div className="flex gap-3">
              <div className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                      <Clock size={20} />
                  </div>
                  <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Submitted</p>
                      <p className="text-sm font-semibold text-slate-900">
                           {new Date(user.created_at || Date.now()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                  </div>
              </div>
            </div>
        </div>
      </motion.div>

      {/* CANDIDATE CARD */}
      <motion.div variants={cardVar} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-50 via-purple-50 to-transparent opacity-50 rounded-bl-full pointer-events-none -mr-10 -mt-10" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {/* User Info */}
              <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600 text-white flex items-center justify-center text-2xl font-bold shadow shadow-indigo-200">
                      {user.user_name?.charAt(0) || "U"}
                  </div>
                  <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Candidate</p>
                      <h3 className="text-xl font-bold text-slate-900">{user.user_name}</h3>
                      <div className="flex items-center gap-2 mt-1 text-slate-500 text-sm">
                          <Mail size={14} /> {user.user_email}
                      </div>
                  </div>
              </div>

               {/* Divider */}
               <div className="hidden md:block w-px bg-slate-100 h-full absolute left-1/3 top-0 bottom-0" />
               <div className="hidden md:block w-px bg-slate-100 h-full absolute right-1/3 top-0 bottom-0" />

               {/* Score */}
               <div className="flex flex-col justify-center items-center text-center">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Score</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-black text-slate-900 tracking-tighter">{user.score}</span>
                        <span className="text-xl font-medium text-slate-400">/ {user.total}</span>
                    </div>
               </div>

               {/* Percentage */}
               <div className="flex flex-col justify-center items-center text-center">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Performance</p>
                   <div className={`px-4 py-2 rounded-xl font-bold text-lg flex items-center gap-2 ${
                       scorePercent >= 70 ? "bg-emerald-100/50 text-emerald-700" :
                       scorePercent >= 40 ? "bg-amber-100/50 text-amber-700" : "bg-rose-100/50 text-rose-700"
                   }`}>
                        <Award size={20} />
                        {scorePercent.toFixed(1)}% Score
                   </div>
               </div>
          </div>
      </motion.div>

      {/* QUESTIONS SECTION */}
      <h2 className="text-2xl font-bold text-slate-800 pt-4">Question Analysis</h2>
      <motion.div 
        variants={containerVar}
        className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6"
      >
        {attempt.map((q: any, index: number) => {
          const isCorrect = q.selected_option === q.correct_option;
          const isNotAttempted = q.selected_option === null;

          return (
            <motion.div
              variants={cardVar}
              key={q.question_id}
              className="group relative bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300 flex flex-col"
            >
              {/* Status Header */}
              <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/30 rounded-t-2xl">
                 <span className="font-mono text-xs font-bold text-slate-400 bg-white border border-slate-200 px-2 py-1 rounded-md">
                     Q{index + 1}
                 </span>
                 
                 {isNotAttempted ? (
                   <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-bold border border-amber-100">
                     <AlertCircle size={14} /> Skipped
                   </div>
                 ) : isCorrect ? (
                   <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold border border-emerald-100">
                     <CheckCircle2 size={14} /> Correct
                   </div>
                 ) : (
                   <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-bold border border-rose-100">
                     <XCircle size={14} /> Incorrect
                   </div>
                 )}
              </div>

              {/* Question Body */}
              <div className="p-6 flex-grow">
                 <p className="font-semibold text-slate-800 text-sm leading-relaxed mb-6">
                   {q.question}
                 </p>

                 {/* Options Grid */}
                 <div className="grid grid-cols-2 gap-3">
                    {["A", "B", "C", "D"].map((opt) => {
                      const text = q[`option_${opt.toLowerCase()}`];
                      const isCorrectOpt = opt === q.correct_option;
                      const isSelectedOpt = opt === q.selected_option;

                      let containerClass = "bg-white border-slate-200 text-slate-600 hover:border-slate-300";
                      let indicatorClass = "bg-slate-100 text-slate-500 group-hover:bg-slate-200";

                      if (isCorrectOpt) {
                          containerClass = "bg-emerald-50/50 border-emerald-200 text-emerald-800 shadow-sm ring-1 ring-emerald-100";
                          indicatorClass = "bg-emerald-200 text-emerald-700";
                      } else if (isSelectedOpt && !isCorrectOpt) {
                          containerClass = "bg-rose-50/50 border-rose-200 text-rose-800 shadow-sm";
                          indicatorClass = "bg-rose-200 text-rose-700";
                      } else if (!isSelectedOpt && !isCorrectOpt && isNotAttempted) {
                         // Default style for unselected
                      } else if (!isSelectedOpt && !isCorrectOpt) {
                         containerClass += " opacity-60";
                      }

                      return (
                        <div
                          key={opt}
                          className={`relative p-3 rounded-xl border text-xs transition-all duration-200 flex items-start gap-3 group/opt ${containerClass}`}
                        >
                          <span className={`shrink-0 w-6 h-6 flex items-center justify-center rounded-lg text-[10px] font-bold transition-colors ${indicatorClass}`}>
                              {opt}
                          </span>
                          <span className="leading-snug mt-0.5 break-words">{text}</span>
                          
                          {isCorrectOpt && (
                              <div className="absolute -top-2 -right-2 bg-emerald-500 text-white rounded-full p-0.5 shadow-sm">
                                  <CheckCircle2 size={12} />
                              </div>
                          )}
                        </div>
                      );
                    })}
                 </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
