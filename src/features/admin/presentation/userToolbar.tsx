"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function UserToolbar({
  search,
  setSearch,
  onDownload,
}: {
  search: string;
  setSearch: (val: string) => void;
  onDownload: () => void;
}) {
  return (
    <div className="flex flex-col md:flex-row w-full items-start md:items-center justify-between gap-4 mb-6">
      {/* Search */}
      <Input
        className="w-full md:w-72"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CSV Export */}
      <Button onClick={onDownload}>
        <Download className="mr-2 h-4 w-4" />
        Download CSV
      </Button>
    </div>
  );
}
