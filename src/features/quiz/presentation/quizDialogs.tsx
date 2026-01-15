"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface SubmittedResult {
    attemptId: string;
    score: number;
    total: number;
}

interface QuizSubmitDialogsProps {
    submitDialogOpen: boolean;
    setSubmitDialogOpen: (v: boolean) => void;

    successDialogOpen: boolean;
    setSuccessDialogOpen: (v: boolean) => void;

    submitting: boolean;
    submittedResult: SubmittedResult | null;

    onConfirmSubmit: () => void;
    onViewResult: () => void;
}

export default function QuizSubmitDialogs({
    submitDialogOpen,
    setSubmitDialogOpen,

    successDialogOpen,
    setSuccessDialogOpen,

    submitting,
    submittedResult,

    onConfirmSubmit,
    onViewResult,
}: QuizSubmitDialogsProps) {
    return (
        <>
            {/* SUBMIT CONFIRMATION */}
            <Dialog open={submitDialogOpen} onOpenChange={setSubmitDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Submit Test?</DialogTitle>
                        <DialogDescription>
                            Once you submit the test, you cannot change your answers.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setSubmitDialogOpen(false)}>
                            Cancel
                        </Button>

                        <Button
                            variant="destructive"
                            onClick={() => onConfirmSubmit()}   
                            disabled={submitting}
                        >
                            {submitting ? "Submitting..." : "Yes, Submit"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog
                open={successDialogOpen}
                onOpenChange={(open) => {
                    setSuccessDialogOpen(open);

                    if (!open) {
                        window.location.href = "/"; // or router.push("/")
                    }
                }}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Test Submitted Successfully!</DialogTitle>
                        <DialogDescription>
                            Your test has been submitted. You can now view your detailed result.
                        </DialogDescription>
                    </DialogHeader>

                    {submittedResult && (
                        <div className="mt-4 space-y-2">
                            <p><strong>Attempt ID:</strong> {submittedResult.attemptId}</p>
                            <p><strong>Score:</strong> {submittedResult.score} / {submittedResult.total}</p>
                        </div>
                    )}

                    <DialogFooter>
                        <Button onClick={onViewResult} className="bg-blue-600 text-white">
                            View Result
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </>
    );
}
