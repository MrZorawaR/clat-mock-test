"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ChangeEvent } from "react";
import { FullPassage, Question, Subject } from "./useQuestionForm";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Check, X, Layers, Type, List, Save } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  subjects: Subject[];
  form: FullPassage;
  editingId: number | null;
  updateField: (field: "subjectId" | "passage", value: string) => void;
  updateQuestion: <K extends keyof Question>(index: number, field: K, value: Question[K]) => void;
  addQuestion: () => void;
  removeQuestion: (index: number) => void;
  handleSubmit: () => void;
};

export default function QuestionDrawer({
  open,
  setOpen,
  subjects,
  form,
  editingId,
  updateField,
  updateQuestion,
  addQuestion,
  removeQuestion,
  handleSubmit,
}: Props) {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto p-0 border-l border-slate-200 shadow-2xl bg-slate-50">
        
        {/* HEADER */}
        <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <SheetHeader className="text-left">
              <SheetTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
                {editingId ? <><Layers className="text-indigo-600" size={20} /> Edit Passage</> : <><Plus className="text-indigo-600" size={20} /> New Passage</>}
              </SheetTitle>
              <p className="text-xs text-slate-500 font-medium">{editingId ? "Modify existing content" : "Create new comprehension set"}</p>
            </SheetHeader>
            <div className="flex gap-2">
                 <Button variant="outline" size="sm" onClick={() => setOpen(false)}>Cancel</Button>
                 <Button size="sm" onClick={handleSubmit} className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 transition-all">
                    <Save size={16} className="mr-2" /> Save
                 </Button>
            </div>
        </div>

        <div className="p-6 space-y-8 pb-24">
          
          {/* BASE INFO SECTION */}
          <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
             <div className="flex items-center gap-2 mb-2">
                 <div className="h-6 w-1 rounded-full bg-indigo-500"/>
                 <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Passage Details</h3>
             </div>
             
             <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-500 uppercase">Subject</Label>
                    <Select
                      value={form.subjectId ? String(form.subjectId) : ""}
                      onValueChange={(value) => updateField("subjectId", value)}
                    >
                      <SelectTrigger className="w-full h-11 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-indigo-100 rounded-xl">
                        <SelectValue placeholder="Select a subject..." />
                      </SelectTrigger>

                      <SelectContent>
                        {subjects.map((s) => (
                          <SelectItem key={s.id} value={String(s.id)}>
                            {s.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-500 uppercase">Content</Label>
                    <Textarea
                      className="min-h-[150px] bg-slate-50 border-slate-200 focus:ring-2 focus:ring-indigo-100 rounded-xl resize-y text-slate-700 leading-relaxed"
                      placeholder="Paste the comprehension passage here..."
                      value={form.passage}
                      onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                        updateField("passage", e.target.value)
                      }
                    />
                  </div>
             </div>
          </div>

          {/* QUESTIONS SECTION */}
          <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                    <div className="h-6 w-1 rounded-full bg-purple-500"/>
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Questions ({form.questions.length})</h3>
                </div>
                <Button size="sm" variant="secondary" onClick={addQuestion} className="bg-white border border-slate-200 hover:bg-slate-50 hover:border-indigo-300 text-indigo-600 font-semibold shadow-sm transition-all h-8 text-xs">
                  <Plus size={14} className="mr-1.5" /> Add Question
                </Button>
              </div>

              <AnimatePresence mode="popLayout">
                {form.questions.map((q, idx) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        key={idx} 
                        className="group relative bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all duration-300"
                    >
                        {/* Question Header */}
                        <div className="flex justify-between items-start mb-4">
                             <span className="flex items-center justify-center h-6 w-6 rounded-md bg-slate-100 text-slate-500 text-xs font-bold font-mono">
                                 {idx + 1}
                             </span>
                             {form.questions.length > 1 && (
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-6 w-6 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full"
                                    onClick={() => removeQuestion(idx)}
                                >
                                    <Trash2 size={14} />
                                </Button>
                             )}
                        </div>

                        {/* Question Input */}
                        <div className="space-y-4">
                             <div className="relative">
                                 <Type className="absolute left-3 top-3 text-slate-400" size={16} />
                                 <Input
                                    placeholder="Enter the question text..."
                                    value={q.question}
                                    onChange={(e) => updateQuestion(idx, "question", e.target.value)}
                                    className="pl-10 h-11 bg-slate-50 border-slate-200 focus:bg-white transition-all font-medium"
                                  />
                             </div>

                             {/* Options Grid */}
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                                {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                                    <div key={opt} className="space-y-1.5 relative group/opt">
                                        <div className="flex justify-between">
                                            <Label htmlFor={`q${idx}-${opt}`} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Option {opt}</Label>
                                            {q.correctOption === opt && (
                                                <span className="flex items-center text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 rounded">
                                                    <Check size={10} className="mr-1" /> Correct
                                                </span>
                                            )}
                                        </div>
                                        <div className="relative">
                                            <div className={`absolute left-0 top-0 bottom-0 w-8 flex items-center justify-center rounded-l-lg border-y border-l text-xs font-bold ${q.correctOption === opt ? 'bg-emerald-100 border-emerald-200 text-emerald-700' : 'bg-slate-100 border-slate-200 text-slate-500'}`}>
                                                {opt}
                                            </div>
                                            <Input
                                                id={`q${idx}-${opt}`}
                                                placeholder={`Answer for ${opt}`}
                                                value={q[`option${opt}` as keyof Question] as string}
                                                onChange={(e) => updateQuestion(idx, `option${opt}` as any, e.target.value)}
                                                className={`pl-10 text-sm h-9 transition-colors ${q.correctOption === opt ? 'border-emerald-200 bg-emerald-50/30 focus:border-emerald-300' : 'border-slate-200 focus:border-indigo-300'}`}
                                            />
                                        </div>
                                    </div>
                                ))}
                             </div>

                             {/* Correct Answer Selection */}
                             <div className="flex items-center justify-end gap-3 pt-2">
                                <span className="text-xs font-semibold text-slate-500 uppercase">Correct Answer:</span>
                                <div className="flex p-1 bg-slate-100 rounded-lg">
                                    {(['A', 'B', 'C', 'D'] as const).map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => updateQuestion(idx, "correctOption", opt)}
                                            className={`w-8 h-8 rounded-md text-xs font-bold transition-all ${
                                                q.correctOption === opt 
                                                ? "bg-white text-emerald-600 shadow-sm ring-1 ring-black/5" 
                                                : "text-slate-400 hover:text-slate-600 hover:bg-slate-200/50"
                                            }`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                             </div>
                        </div>
                    </motion.div>
                ))}
              </AnimatePresence>
            
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
