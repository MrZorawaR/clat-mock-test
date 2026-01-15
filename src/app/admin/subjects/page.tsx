"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { MoreVertical, Pen, TrashIcon, Book, Plus, Search, BookOpen, Layers, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence, Variants } from "framer-motion";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    }
  }
};

const item: Variants = {
  hidden: { y: 15, opacity: 0, scale: 0.98 },
  show: { 
    y: 0, 
    opacity: 1, 
    scale: 1,
    transition: { 
      type: "spring", 
      bounce: 0.3,
      duration: 0.5
    } 
  }
};

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  // Edit states
  const [editOpen, setEditOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  // Search filter
  const [search, setSearch] = useState("");

  // Fetch all subjects
  const fetchSubjects = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/subjects");
      const data = await res.json();
      setSubjects(data);
    } catch (error) {
      toast.error("Failed to fetch subjects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  // Add subject
  const addSubject = async () => {
    if (!name.trim()) return toast.warning("Enter a subject name");

    try {
      const res = await fetch("/api/subjects", {
        method: "POST",
        body: JSON.stringify({ name }),
        headers: { "Content-Type": "application/json" },
      });
      
      if (!res.ok) {
        throw new Error("Failed to add subject");
      }

      toast.success("Subject added successfully");
      setName("");
      fetchSubjects();
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  // Open edit modal
  const startEdit = (subject: any) => {
    setEditId(subject.id);
    setEditName(subject.name);
    setEditOpen(true);
  };

  // Save edit
  const updateSubject = async () => {
    if (!editName.trim()) return toast.warning("Enter subject name");

    try {
      await fetch(`/api/subjects?id=${editId}`, {
        method: "PUT",
        body: JSON.stringify({ name: editName }),
        headers: { "Content-Type": "application/json" },
      });

      toast.success("Subject updated!");
      setEditOpen(false);
      fetchSubjects();
    } catch (error) {
      toast.error("Failed to update");
    }
  };

  // Delete subject
  const deleteSubject = async (id: number) => {
    if (!confirm("Are you sure you want to delete this subject?")) return;

    try {
      const res = await fetch(`/api/subjects?id=${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message?.join("\n") || "Failed to delete");
        return;
      }

      toast.success("Subject deleted!");
      fetchSubjects();
    } catch (error) {
      toast.error("Error deleting subject");
    }
  };

  const filteredSubjects = subjects.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-[1600px] mx-auto space-y-8 p-4 md:p-6"
    >
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <div className="h-8 w-1 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full"></div>
             <h1 className="text-4xl font-black tracking-tight text-slate-900">
               Subjects
             </h1>
          </div>
          <p className="text-slate-500 text-lg ml-3">Manage and organize your question bank categories.</p>
        </div>
        
        <div className="flex items-center gap-2">
            <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm text-sm font-medium text-slate-600">Total
                <span className="text-indigo-600 font-bold"> {subjects.length}</span> Subjects
            </div>
        </div>
      </div>

      {/* ACTION BAR */}
      <motion.div 
        variants={item}
        className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow shadow-slate-200/40 flex flex-col xl:flex-row gap-6 justify-between items-stretch xl:items-center sticky top-4 z-10"
      >
        <div className="flex flex-col md:flex-row gap-4 w-full xl:w-auto flex-1">
          {/* Add Input */}
          <div className="relative group w-full md:max-w-md transition-all">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl opacity-0 group-focus-within:opacity-100 blur transition-opacity duration-500 -z-10"></div>
            <div className="relative flex items-center bg-white rounded-xl overflow-hidden border border-slate-200 group-focus-within:border-transparent transition-all">
                <div className="pl-4 text-slate-400">
                    <BookOpen size={20} />
                </div>
                <Input
                  placeholder="Create a new subject..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border-0 focus-visible:ring-0 h-12 text-base bg-transparent"
                />
                <Button 
                    onClick={addSubject} 
                    className="mr-2 h-9 bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-4 font-medium transition-all"
                >
                    <Plus size={16} className="mr-2" /> Add
                </Button>
            </div>
          </div>
          
          <div className="hidden md:block w-px bg-slate-200 mx-2"></div>

          {/* Search Input */}
          <div className="relative w-full md:max-w-sm group">
            <Input
              placeholder="Search subjects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-11 h-12 bg-slate-50 border-slate-200 focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 rounded-xl transition-all"
            />
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
          </div>
        </div>
      </motion.div>

      {/* GRID */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredSubjects.map((s: any, i) => (
            <motion.div
              layout
              variants={item}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              key={s.id}
              whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.12)" }}
              className="group relative bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm hover:border-indigo-500/30 overflow-hidden transition-all duration-300"
            >
              {/* DECORATIVE BACKGROUND GRAIN/GRADIENT */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700 ease-out"></div>
              
              <div className="relative flex justify-between items-start mb-6">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-50 border border-indigo-100/50 text-indigo-600 flex items-center justify-center shadow-inner group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-500">
                     <Layers className="h-7 w-7" />
                  </div>
                  
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-48 p-1.5 bg-white/95 backdrop-blur-xl border border-slate-100 shadow-2xl rounded-2xl ring-1 ring-slate-400/10">
                      <div className="text-xs font-semibold text-slate-400 px-3 py-2 uppercase tracking-wider">Actions</div>
                      <button
                        className="w-full text-left px-3 py-2.5 text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 rounded-xl flex items-center gap-3 transition-colors font-medium"
                        onClick={() => startEdit(s)}
                      >
                        <Pen className="h-4 w-4" /> Rename
                      </button>
                      <button
                        className="w-full text-left px-3 py-2.5 text-sm text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-xl flex items-center gap-3 transition-colors font-medium"
                        onClick={() => deleteSubject(s.id)}
                      >
                        <TrashIcon className="h-4 w-4" /> Delete Subject
                      </button>
                    </PopoverContent>
                  </Popover>
              </div>

              <div className="relative">
                <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-700 transition-colors" title={s.name}>{s.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        ID: {s.id}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100/50">
                        Active
                    </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Helper text if no subjects */}
        {!loading && filteredSubjects.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
             <div className="bg-white p-6 rounded-3xl shadow-xl shadow-indigo-100/50 mb-6 border border-indigo-50">
                 <Search className="h-10 w-10 text-indigo-400" />
             </div>
             <h3 className="text-xl font-bold text-slate-800 mb-2">No subjects found</h3>
             <p className="text-slate-500 max-w-xs mx-auto">We couldn't find any subjects matching your search. Try adjusting your keywords.</p>
          </div>
        )}
      </motion.div>

      {/* EDIT POPUP */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl border-0 shadow-2xl focus:outline-none overflow-hidden p-0 bg-white">
           {/* Header with gradient */}
           <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 p-6 pb-4">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black text-slate-800 flex items-center gap-2">
                    <Sparkles className="h-6 w-6 text-indigo-500" />
                    Edit Subject
                </DialogTitle>
                <DialogDescription className="text-slate-500 text-base">
                  Update the subject name below.
                </DialogDescription>
              </DialogHeader>
           </div>

          <div className="p-6 space-y-4">
             <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Subject Name</label>
                <div className="relative group">
                    <Input
                      placeholder="e.g. Mathematics"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="pl-11 h-14 bg-slate-50 border-slate-200 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 rounded-2xl text-lg transition-all"
                    />
                    <Book className="absolute left-4 top-4.5 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                </div>
            </div>
          </div>

          <DialogFooter className="p-6 pt-2 bg-slate-50/50 gap-3">
            <Button variant="outline" onClick={() => setEditOpen(false)} className="rounded-xl h-12 border-slate-200 hover:bg-white hover:border-slate-300 text-slate-600 font-medium px-6">
              Cancel
            </Button>
            <Button onClick={updateSubject} className="rounded-xl h-12 bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-200 text-white font-bold px-8 transition-all hover:scale-[1.02] active:scale-[0.98]">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
