"use client";

import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";

interface Props {
  left: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
}

export default function QuizResizableLayout({ left, center, right }: Props) {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="flex flex-1 overflow-hidden bg-white"
    >
      {/* LEFT PANEL */}
      <ResizablePanel defaultSize={60} minSize={10}>
        <div className="h-full overflow-y-auto border-r border-[#E6EDF7] p-4">
          {left}
        </div>
      </ResizablePanel>

      <ResizableHandle />

      {/* CENTER PANEL */}
      <ResizablePanel defaultSize={45} minSize={40}>
        <div className="h-full overflow-y-auto p-6">
          {center}
        </div>
      </ResizablePanel>

      <ResizableHandle />

      {/* RIGHT PANEL */}
      <ResizablePanel defaultSize={25} minSize={10}>
        <div className="h-full overflow-y-auto border-l border-[#E6EDF7] p-4">
          {right}
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
