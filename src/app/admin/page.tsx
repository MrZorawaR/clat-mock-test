"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { motion } from "framer-motion";
import { Users, FileCheck, HelpCircle, TargetIcon } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0, filter: "blur(10px)" },
  show: { y: 0, opacity: 1, filter: "blur(0px)", transition: { type: "spring" as const, bounce: 0.4 } }
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-zinc-100 text-sm">
        <p className="font-semibold text-zinc-800 mb-1">{label || payload[0].name}</p>
        <p className="text-zinc-600">
          <span className="font-medium" style={{ color: payload[0].color }}>
            {payload[0].value}
          </span>
          {' '}
          {typeof label === 'string' ? 'Score' : 'Questions'}
        </p>
      </div>
    );
  }
  return null;
};

type DashboardPayload = {
  totals: {
    totalAll: number;
    totalStudents: number;
    totalTests: number;
    avgScore: number;
    avgAttemptsPerUser: number;
    subjectsCount: number;
    totalQuestions: number;
  };
  recentAttempts: Array<{
    id: string;
    userId: string;
    score: number;
    total: number;
    createdAt: string;
    userName?: string;
    userEmail?: string;
  }>;
  questionsPerSubject: Array<{ subjectId?: number; subjectName?: string; questionCount: number }>;
  generatedAt: string;
};

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);

  async function fetchDashboard() {
    try {
      setLoading(true);

      const params = new URLSearchParams();
      if (from) params.set("from", from);
      if (to) params.set("to", to);

      const res = await fetch(`/api/dashboard?${params.toString()}`, {
        cache: "no-store",
      });

      const json = await res.json();
      setData(json);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, [from, to]);

  const totalQuestions = data?.questionsPerSubject?.reduce(
    (sum, item) => sum + (item.questionCount || 0),
    0
  );

  const KPIS = {
    totalStudents: data?.totals?.totalStudents || 0,
    testsTaken: data?.totals?.totalTests || 0,
    averageScore: data?.totals?.avgScore || 0,
    totalQuestions: totalQuestions || 0
  };

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6'];

  const SUBJECT_BREAKDOWN = data?.questionsPerSubject?.map((q, i) => ({
    name: q?.subjectName || 'Subject',
    value: q?.questionCount || 0,
    color: COLORS[i % COLORS.length]
  })) || [];

  const RECENT_ATTEMPTS = data?.recentAttempts?.map(r => ({
    student: r?.userName || 'User',
    score: r?.score || 0
  })) || [];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-pulse text-zinc-400">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8 md:p-6"
    >
      <div>
        <div className="flex items-center gap-2 mb-1">
             <div className="h-8 w-1 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full"></div>
             <h1 className="text-4xl font-black tracking-tight text-slate-900">
               Dashboard
             </h1>
          </div>
        <p className="text-zinc-500 mt-2">Overview of your academy's performance.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Students" 
          value={KPIS.totalStudents} 
          icon={Users} 
          color="bg-blue-500" 
          trend="Registered Users"
        />
        <StatsCard 
          title="Tests Taken" 
          value={KPIS.testsTaken} 
          icon={FileCheck} 
          color="bg-indigo-500 text-white" 
          trend="Total Attempts"
        />
        <StatsCard 
          title="Average Score" 
          value={`${KPIS.averageScore}%`} 
          icon={TargetIcon} 
          color="bg-emerald-500 text-white"
          trend="Students Average" 
        />
        <StatsCard 
          title="Total Questions" 
          value={KPIS.totalQuestions} 
          icon={HelpCircle} 
          color="bg-orange-500" 
          trend="In Question Bank"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Questions Breakdown Chart */}
        <motion.div variants={item} className="lg:col-span-1 rounded-3xl bg-white p-6 shadow-sm border border-zinc-100 min-h-max">
          <h3 className="font-semibold text-lg mb-6">Subject Distribution</h3>
          <div className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SUBJECT_BREAKDOWN}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {SUBJECT_BREAKDOWN.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  content={<CustomTooltip />}
                />
                <Legend 
                  layout="horizontal" 
                  verticalAlign="bottom" 
                  align="center" 
                  wrapperStyle={{ paddingTop: '20px' }} 
                  formatter={(value) => <span className="text-zinc-600 text-sm font-medium ml-1">{value.length > 15 ? `${value.slice(0, 15)}...` : value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Attempts & Activity */}
        <motion.div variants={item} className="lg:col-span-2 rounded-3xl bg-white p-6 shadow-sm border border-zinc-100 flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
          <h3 className="font-semibold text-lg mb-6 text-zinc-800">Recent Performance</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RECENT_ATTEMPTS.slice(0, 5)} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis 
                  dataKey="student" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 12 }} 
                  dy={10} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f4f4f5', radius: 8 }}
                  content={<CustomTooltip />}
                />
                <Bar 
                  dataKey="score" 
                  fill="#6366f1" 
                  radius={[8, 8, 8, 8]} 
                >
                  {RECENT_ATTEMPTS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#818cf8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Breakdowns detail table */}
      <motion.div variants={item} className="rounded-3xl bg-white p-6 shadow-sm border border-zinc-100 hover:shadow-md transition-shadow mt-20">
          <h3 className="font-semibold text-lg mb-4 text-zinc-800">Detailed Question Breakdown</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {SUBJECT_BREAKDOWN.map((subject) => (
              <motion.div 
                whileHover={{ scale: 1.02, backgroundColor: '#fafafa' }}
                key={subject.name} 
                className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 transition-colors cursor-default"
              >
                <div className="text-sm text-zinc-500 truncate font-medium" title={subject.name}>{subject.name}</div>
                <div className="text-3xl font-bold mt-2" style={{ color: subject.color }}>{subject.value}</div>
                <div className="text-xs text-zinc-400 mt-1 font-medium">available questions</div>
              </motion.div>
            ))}
          </div>
      </motion.div>

    </motion.div>
  );
}

function StatsCard({ title, value, icon: Icon, color, trend }: any) {
  return (
    <motion.div 
      variants={item}
      whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)" }}
      className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-sm border border-zinc-100 group transition-all duration-300"
    >
      {/* Background decoration */}
      <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full ${color} opacity-5 blur-2xl transition-all duration-500 group-hover:opacity-15 group-hover:scale-110`} />
      
      <div className="relative flex items-center justify-between z-10">
        <div>
          <p className="text-sm font-medium text-zinc-500 group-hover:text-zinc-600 transition-colors">{title}</p>
          <h3 className="text-3xl font-bold text-zinc-900 mt-2 tracking-tight">{value}</h3>
          <div className="flex items-center mt-2 text-sm bg-zinc-50 w-fit px-2 py-1 rounded-full border border-zinc-100">
             <span className="text-emerald-600 font-semibold text-xs tracking-wide">{trend}</span>
          </div>
        </div>
        <div className={`p-4 rounded-2xl ${color} bg-opacity-10 text-white shadow-inner group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-6 h-6 stroke-[2.5px] ${color.replace('bg-', 'text-')}`} />
        </div>
      </div>
    </motion.div>
  );
}
