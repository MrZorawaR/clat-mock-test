import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";

export default function PreviousTestsCard() {
  return (
    <Link
      href="/tests"
      className="bg-[#F7F9FC] border border-[#DCE3EE] rounded-xl p-6 block hover:bg-[#F0F4FD] transition"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#1B2B48]">My Previous Tests</h2>
          <p className="text-sm text-[#4F5E78] mt-1">Review your past attempts.</p>
        </div>

        <FileText className="h-6 w-6 text-[#1E68D0]" />
      </div>

      <div className="mt-4 text-[#1E68D0] flex items-center gap-1 font-medium">
        View History <ArrowRight size={16} />
      </div>
    </Link>
  );
}
