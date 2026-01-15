"use client";

import { useState, useEffect, ChangeEvent } from "react";

export type Subject = {
  id: number;
  name: string;
};

export type Question = {
  id?: number;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: "A" | "B" | "C" | "D";
};

export type FullPassage = {
  id?: number;
  subjectId: number | "";
  passage: string;
  questions: Question[];
};

export function useQuestionForm(onRefresh: () => void) {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [form, setForm] = useState<FullPassage>({
    id: undefined,
    subjectId: "",
    passage: "",
    questions: [
      {
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctOption: "A",
      },
    ],
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // Load subjects
  useEffect(() => {
    async function loadSubjects() {
      const res = await fetch("/api/subjects");
      const data = await res.json();
      setSubjects(data);
    }
    loadSubjects();
  }, []);

  // Open drawer for create
  const startCreate = () => {
    setEditingId(null);
    setForm({
      id: undefined,
      subjectId: "",
      passage: "",
      questions: [
        {
          question: "",
          optionA: "",
          optionB: "",
          optionC: "",
          optionD: "",
          correctOption: "A",
        },
      ],
    });
  };

  // Open drawer for edit
  const startEdit = async (id: number) => {
    setLoading(true);
    setEditingId(id);

    const res = await fetch(`/api/passages/full?id=${id}`);
    const data = await res.json();

    const questions: Question[] = data.questions.map((q: any) => ({
      id: q.id,
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctOption: q.correctOption,
    }));

    setForm({
      id: data.id,
      subjectId: data.subjectId,
      passage: data.passage,
      questions,
    });

    setLoading(false);
  };

  // Update simple field
  const updateField = (field: "subjectId" | "passage", value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: field === "subjectId" ? Number(value) || "" : value,
    }));
  };

  // Update question
  const updateQuestion = <K extends keyof Question>(
    index: number,
    field: K,
    value: Question[K]
  ) => {
    setForm((prev) => {
      const updated = [...prev.questions];
      updated[index][field] = value;
      return { ...prev, questions: updated };
    });
  };

  // Add question
  const addQuestion = () => {
    setForm((prev) => ({
      ...prev,
      questions: [
        ...prev.questions,
        {
          question: "",
          optionA: "",
          optionB: "",
          optionC: "",
          optionD: "",
          correctOption: "A",
        },
      ],
    }));
  };

  // Remove question
  const removeQuestion = (index: number) => {
    setForm((prev) => {
      const updated = [...prev.questions];
      updated.splice(index, 1);
      return { ...prev, questions: updated };
    });
  };

  // Submit create/update
  const handleSubmit = async () => {
    if (!form.subjectId) return alert("Select subject");
    if (!form.passage.trim()) return alert("Add passage");
    if (form.questions.length === 0) return alert("Add at least one question");

    const payload = {
      passageId: form.id,
      subjectId: form.subjectId,
      passage: form.passage,
      questions: form.questions,
    };

    const method = editingId ? "PUT" : "POST";

    await fetch("/api/passages/full", {
      method,
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    });

    alert(editingId ? "Updated!" : "Created!");

    onRefresh();
  };

  return {
    subjects,
    form,
    editingId,
    loading,
    startCreate,
    startEdit,
    updateField,
    updateQuestion,
    addQuestion,
    removeQuestion,
    handleSubmit,
  };
}
