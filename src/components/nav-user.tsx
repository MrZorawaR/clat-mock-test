"use client"

import { useSession, signOut } from "next-auth/react"
import { BadgeCheck, ChevronsUpDown, LogOut, Sparkles } from "lucide-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export function NavUser() {
  const { data: session, status } = useSession()
  const { isMobile } = useSidebar()

  // You can change this to a skeleton/loader if you want
  if (status === "loading") {
       return (
         <div className="flex items-center gap-3 p-2 rounded-xl border border-transparent animate-pulse">
            <div className="h-9 w-9 bg-slate-200 rounded-lg"></div>
            <div className="flex-1 space-y-1">
                <div className="h-3 w-20 bg-slate-200 rounded"></div>
                <div className="h-2 w-28 bg-slate-100 rounded"></div>
            </div>
         </div>
       )
  }

  // If no user is logged in, don’t render the menu
  if (!session?.user) return null

  const user = {
    name: `${session?.user?.firstName??""} ${session?.user?.lastName??""}`.trim(),
    email: session.user.email ?? "",
    avatar: session.user.image ?? "",
  }

  const initials =
    user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "U"

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-white data-[state=open]:shadow-md data-[state=open]:border-indigo-100 hover:bg-white hover:shadow-sm border border-transparent transition-all duration-200 rounded-xl px-2"
            >
              <Avatar className="h-9 w-9 rounded-lg border border-slate-100 shadow-sm">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-xs">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight pl-1">
                <span className="truncate font-semibold text-slate-700">{user.name}</span>
                <span className="truncate text-xs text-slate-400">{user.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4 text-slate-400 group-hover:text-slate-600" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-2xl border-slate-200 shadow-xl p-2 bg-white/95 backdrop-blur-sm"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-3 px-2 py-2.5 text-left text-sm bg-slate-50/50 rounded-xl border border-slate-100/50 mb-1">
                <Avatar className="h-9 w-9 rounded-lg border border-white shadow-sm">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-xs">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-bold text-slate-800">
                    {user.name}
                  </span>
                  <span className="truncate text-xs text-slate-500">{user.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-slate-100 my-1"/>
            
            <DropdownMenuItem
              onClick={() => signOut()}
              className="text-rose-600 focus:text-rose-700 focus:bg-rose-50 rounded-lg cursor-pointer"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span className="font-medium">Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
