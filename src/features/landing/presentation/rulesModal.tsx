"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function RulesModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ok = localStorage.getItem("gil_rules_accepted");
    if (!ok) setOpen(true);
  }, []);

  const accept = () => {
    localStorage.setItem("gil_rules_accepted", "true");
    setOpen(false);
  };

  return (
    <Dialog open={open}>
      <DialogContent
        className="
          p-0 max-w-full w-full h-[90vh]
          flex flex-col
          rounded-none
        "
      >
        {/* ---------- STICKY HEADER ---------- */}
        <DialogHeader
          className="sticky top-0 bg-white border-b px-8 py-5 z-30"
        >
          <DialogTitle className="text-2xl font-semibold">
            Mock Test Competition – Rules & Prize Criteria
          </DialogTitle>

          <p className="text-sm text-gray-500 mt-1">
            Please read the instructions carefully before continuing.
          </p>
        </DialogHeader>

        {/* ---------- SCROLLABLE CONTENT ---------- */}
        <div className="flex-1 overflow-y-auto px-8 py-2 space-y-6 text-[16px] leading-relaxed">

          <section>
            <h2 className="font-bold text-lg">1. ELIGIBILITY & PARTICIPATION</h2>
            <p>1.1. All students must attempt atleast 3 mock tests available on this website </p>
            <p>1.2. All mock tests are free of cost; no registration fee is required.</p>
            <p>1.3. Only students with valid CLAT / AILET / LSAT registration & roll numbers are eligible for prizes.</p>
          </section>

          <section>
            <h2 className="font-bold text-lg">2. EVALUATION & RANKING</h2>
            <p>2.1. Evaluation is based on the total marks obtained across all mock tests.</p>
            <p>2.2. A consolidated merit list will be prepared.</p>
          </section>

          <section>
            <h2 className="font-bold text-lg">3. PRIZE DISTRIBUTION</h2>
            <p>3.1. Top 20 performers will be awarded based on aggregate marks.</p>
            <p>3.2. Prize distribution details will be announced separately.</p>
          </section>

          <section>
            <h2 className="font-bold text-lg">4. TIE-BREAKING RULES</h2>
            <p>4.1. Higher Legal Reasoning aggregate gets priority.</p>
            <p>4.2. If tie persists, Class 10th percentage will decide ranking.</p>
            <p>4.3. Further ties may be resolved using an additional fair criterion by the institution.</p>
          </section>

          <section>
            <h2 className="font-bold text-lg">5. GENERAL CONDITIONS</h2>
            <p>5.1. Any malpractice leads to immediate disqualification.</p>
            <p>5.2. The institution’s results shall be final.</p>
            <p>5.3. Any dispute or exception will be decided by the competent authority of GIL.</p>
          </section>
        </div>

        {/* ---------- STICKY FOOTER ---------- */}
        <div className="bg-white border-t px-8 py-4 flex items-center justify-between">
          <a
            href="/RULES-MOCK-TEST.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-gray-100 text-sm"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </a>

          <Button onClick={accept} className="px-6">
            I Agree & Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
