"use client"

import * as React from "react"
import {
  Layers,
  Sparkles,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { navMockData } from "@/lib/mock/mockdata"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar 
      collapsible="icon" 
      className="border-r border-indigo-50/50 bg-gradient-to-b from-slate-50 via-white to-slate-50 shadow-2xl"
      {...props}
    >
      <SidebarHeader className="pb-4 pt-5 px-4">
        <TeamSwitcher
          company={{
            name: "CLATPrep Admin",
            logo: Sparkles,
            plan: ""
          }}
        />
      </SidebarHeader>
      
      <SidebarSeparator className="bg-indigo-50/50 mx-4" />

      <SidebarContent className="px-3 py-4">
        <div className="px-2 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Main Menu
        </div>
        <NavMain items={navMockData.navMain} />
      </SidebarContent>

      <SidebarSeparator className="bg-indigo-50/50 mx-4" />

      <SidebarFooter className="p-4 bg-slate-50/50 backdrop-blur-sm">
        <NavUser />
      </SidebarFooter>
      <SidebarRail className="hover:bg-indigo-500/10 transition-colors" />
    </Sidebar>
  )
}
