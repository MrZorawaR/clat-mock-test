"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export default function ExamInstructionModal({ open, setOpen }: Props) {
  const router = useRouter();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-[#1B2B48]">
            CLAT Exam Instructions
          </DialogTitle>
        </DialogHeader>

        <div className="text-sm text-[#1B2B48] space-y-3">
          <p>This mock test follows the official CLAT pattern.</p>

          <div className="bg-[#F7F9FC] border border-[#DCE3EE] p-4 rounded-lg">
            <p><strong>Duration:</strong> 120 Minutes</p>
            <p><strong>Max Marks:</strong> 120</p>
          </div>

          <ul className="list-disc pl-5 space-y-1 text-[#4F5E78]">
            <li>120 MCQs.</li>
            <li>+1 for correct.</li>
            <li>-0.25 for incorrect.</li>
            <li>No clarifications allowed.</li>
          </ul>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button className="bg-[#1E68D0] text-white" onClick={() => router.push("/quiz")}>
            I Agree, Start Test
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
