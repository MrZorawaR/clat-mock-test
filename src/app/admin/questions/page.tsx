"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import QuestionDrawer from "./QuestionDrawer";
import { useQuestionForm } from "./useQuestionForm";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Plus, LayoutList, Pen, Trash2, BookOpen, Layers } from "lucide-react";

type PassageListItem = {
    id: number;
    subject_id: number;
    subject_name: string;
    content: string;
    question_count: number;
};

// Animation variants
const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const item: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.4 } }
};

export default function QuestionsPage() {
    const [passages, setPassages] = useState<PassageListItem[]>([]);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedSubject, setSelectedSubject] = useState<string>("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const gridRef = useRef<HTMLDivElement>(null);
    const pageSize = 9;

    const form = useQuestionForm(loadPassages);

    async function loadPassages() {
        try {
            setLoading(true);
            const res = await fetch("/api/passages/all");
            const data = await res.json();
            setPassages(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load passages", error);
            setPassages([]);
        } finally {
            setLoading(false);
        }
    }
    
    useEffect(() => {
        loadPassages();
    }, []);

    // Filter Logic
    const filteredPassages = passages.filter((p) => {
        const matchesSubject = selectedSubject === "all" || p.subject_id === Number(selectedSubject);
        const matchesSearch = p.content.toLowerCase().includes(search.toLowerCase()) || 
                              p.subject_name.toLowerCase().includes(search.toLowerCase());
        return matchesSubject && matchesSearch;
    });

    // Pagination Logic
    const totalPages = Math.ceil(filteredPassages.length / pageSize);
    const paginatedPassages = filteredPassages.slice((page - 1) * pageSize, page * pageSize);

    // Reset page on filter change
    useEffect(() => {
        setPage(1);
    }, [selectedSubject, search]);

    // Smooth scroll to top on page change
    useEffect(() => {
        if (gridRef.current) {
            gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [page]);

    const handleCreate = () => {
        form.startCreate();
        setDrawerOpen(true);
    };

    const handleEdit = async (id: number) => {
        await form.startEdit(id);
        setDrawerOpen(true);
    };
    
    const deletePassage = async (id: number) => {
        if (!confirm("Are you sure you want to delete this passage and all its questions?"))
            return;

        await fetch(`/api/passages/full?id=${id}`, {
            method: "DELETE",
        });

        await loadPassages();
    };

    return (
        <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="md:p-8 max-w-[1600px] mx-auto space-y-8"
        >

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                     <div className="h-8 w-1 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full"></div>
                     <h1 className="text-4xl font-black tracking-tight text-slate-900">
                       Passages & Questions
                     </h1>
                  </div>
                  <p className="text-slate-500 text-lg ml-3">Manage comprehension passages and their question sets.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                     <Button 
                        onClick={handleCreate} 
                        className="h-11 bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-6 font-medium shadow-lg shadow-slate-200/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <Plus className="mr-2 h-4 w-4" /> Add Passage
                    </Button>
                </div>
            </div>

            {/* SEARCH & FILTER BAR */}
            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                 <div className="md:col-span-2 relative">
                    <input 
                        type="text" 
                        placeholder="Search passages content..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-11 pl-4 pr-4 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none text-slate-700 placeholder:text-slate-400 font-medium"
                    />
                 </div>
                 <div className="md:col-span-1">
                    <Select
                        value={selectedSubject}
                        onValueChange={(value) => setSelectedSubject(value)}
                    >
                        <SelectTrigger className="w-full h-11 rounded-xl bg-slate-50 border-transparent focus:bg-white hover:bg-slate-100 transition-colors font-medium text-slate-700">
                            <SelectValue placeholder="All Subjects" />
                        </SelectTrigger>

                        <SelectContent className="rounded-xl border-slate-200 shadow-xl">
                            <SelectItem value="all">All Subjects</SelectItem>
                            {form.subjects.map((sub) => (
                                <SelectItem key={sub.id} value={String(sub.id)}>
                                    {sub.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                 </div>
            </motion.div>

            {/* RESULTS COUNT */}
            {!loading && (
                 <motion.div variants={item} className="flex items-center gap-2 text-sm text-slate-500 px-1" ref={gridRef}>
                    <p>
                        Showing <span className="font-bold text-slate-900">{Math.min((page - 1) * pageSize + 1, filteredPassages.length)}</span> to <span className="font-bold text-slate-900">{Math.min(page * pageSize, filteredPassages.length)}</span> of <span className="font-bold text-slate-900">{filteredPassages.length}</span> passages
                    </p>
                </motion.div>
            )}

            {/* PASSAGE GRID */}
            <motion.div 
                layout
                variants={item}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence mode="popLayout">
                    {loading ? (
                         <motion.div 
                            key="loader"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="col-span-full flex flex-col items-center justify-center py-20"
                        >
                            <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent mb-4" />
                            <p className="text-slate-500 font-medium">Loading passages...</p>
                        </motion.div>
                    ) : (
                        paginatedPassages.map((p) => (
                            <motion.div
                                layout
                                variants={item}
                                initial="hidden"
                                animate="show"
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={p.id}
                                className="group relative bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[220px]"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-wider">
                                            <BookOpen size={10} /> {p.subject_name}
                                        </span>
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold">
                                            {p.question_count}
                                        </span>
                                    </div>
                                    
                                    <p className="text-slate-800 leading-relaxed line-clamp-4 font-medium text-sm">
                                        {p.content}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-50">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleEdit(p.id)}
                                        className="flex-1 h-9 bg-white border-slate-200 text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 transition-all font-semibold text-xs"
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        size="sm"
                                        onClick={() => deletePassage(p.id)}
                                        className="h-9 px-3 bg-white border border-transparent text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                                    >
                                        <Trash2 size={16} />
                                    </Button>
                                </div>
                            </motion.div>
                    )))}
                </AnimatePresence>
            </motion.div>
                
            {/* Empty State */}
            {!loading && filteredPassages.length === 0 && (
                <motion.div variants={item} className="flex flex-col items-center justify-center py-20 text-slate-400 col-span-full">
                    <div className="bg-slate-50 p-6 rounded-full mb-4">
                        <LayoutList size={32} />
                    </div>
                    <p className="text-lg font-medium">No passages found.</p>
                    <p className="text-sm">Try distinct search terms.</p>
                </motion.div>
            )}

            {/* Pagination Controls */}
                <motion.div variants={item} className="flex items-center justify-center gap-4 pt-4">
                    <Button
                        variant="ghost"
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                        className="text-slate-500 hover:text-indigo-600"
                    >
                        Previous
                    </Button>
                    <span className="text-sm font-bold text-slate-700 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
                        Page {page} of {totalPages}
                    </span>
                    <Button
                         variant="ghost"
                         onClick={() => setPage(page + 1)}
                         disabled={page === totalPages}
                         className="text-slate-500 hover:text-indigo-600"
                    >
                        Next
                    </Button>
                </motion.div>

            <QuestionDrawer
                open={drawerOpen}
                setOpen={setDrawerOpen}
                subjects={form.subjects}
                form={form.form}
                editingId={form.editingId}
                updateField={form.updateField}
                updateQuestion={form.updateQuestion}
                addQuestion={form.addQuestion}
                removeQuestion={form.removeQuestion}
                handleSubmit={async () => {
                    await form.handleSubmit();
                    setDrawerOpen(false);
                }}
            />
        </motion.div>

    );
}
