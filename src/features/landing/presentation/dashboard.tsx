"use client";

import { useSession } from "next-auth/react";
import { useState } from "react";
import { useDashboard } from "../application/useDashboard";
import CtaSection from "./ctaSection";
import ExamInstructionModal from "./examInstructionModal";
import HeaderSection from "./headerSection";
import DashboardNavbar from "./dashboardNavbar";

export default function DashboardPage() {
  const { data } = useSession();
  const { date, time, greeting } = useDashboard();
  const [open, setOpen] = useState(false);

  const fullName =
    `${data?.user?.firstName || ""} ${data?.user?.lastName || ""}`.trim() ||
    "Student";

  return (
    <div className="min-h-screen bg-[#E8EDF6]">
      <DashboardNavbar />

      <div className=" mx-auto px-6 py-10">
        <div className=" p-8 md:p-10">
          
          <HeaderSection
            date={date}
            time={time}
            greeting={greeting}
            fullName={fullName}
            onOpenModal={() => setOpen(true)}
          />

          <hr className="my-8 border-[#DCE3EE]" />

          <CtaSection onStartTest={() => setOpen(true)} />
        </div>
      </div>

      <ExamInstructionModal open={open} setOpen={setOpen} />
    </div>
  );
}
