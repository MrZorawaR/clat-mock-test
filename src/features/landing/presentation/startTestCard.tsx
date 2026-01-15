import { ArrowRight, PenLine } from "lucide-react";

interface Props {
  onStart: () => void;
}

export default function StartTestCard({ onStart }: Props) {
  return (
    <button
      onClick={onStart}
      className="bg-[#F7F9FC] border border-[#DCE3EE] rounded-xl p-6 text-left hover:bg-[#F0F4FD] transition-all"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#1B2B48]">Start New Test</h2>
          <p className="text-sm text-[#4F5E78] mt-1">Begin a fresh CLAT/ AILET/ LSAT mock test.</p>
        </div>

        <PenLine className="h-6 w-6 text-[#1E68D0]" />
      </div>

      <div className="mt-4 text-[#1E68D0] flex items-center gap-1 font-medium">
        Start Now <ArrowRight size={16} />
      </div>
    </button>
  );
}
