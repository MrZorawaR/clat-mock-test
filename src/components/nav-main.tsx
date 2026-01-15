"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, type LucideIcon, Circle } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarMenu className="space-y-1.5">
        {items.map((item) => {
          const hasChildren = item.items && item.items.length > 0;
          const isActive = pathname === item.url;
          
          // Premium button styling
          const buttonClass = `group/menu-btn h-11 px-3.5 text-sm font-medium transition-all duration-300 ease-out rounded-xl border border-transparent 
            ${isActive 
               ? "bg-indigo-50 text-indigo-700 shadow-sm border-indigo-100" 
               : "text-slate-600 hover:text-indigo-700 hover:bg-indigo-50/80 hover:shadow-sm hover:border-indigo-100/50"
            }`;
          
          const iconClass = `mr-3 h-4.5 w-4.5 transition-colors duration-300 
            ${isActive 
               ? "text-indigo-600" 
               : "text-slate-400 group-hover/menu-btn:text-indigo-500 group-data-[state=open]/menu-btn:text-indigo-600"
            }`;

          return (
            <SidebarMenuItem key={item.title}>

              {/* If ITEM HAS SUBMENU */}
              {hasChildren ? (
                <Collapsible className="group/collapsible" defaultOpen={item.isActive}>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={item.title} className={buttonClass}>
                      {item.icon && <item.icon className={iconClass} />}
                      <span className="flex-1 tracking-tight">{item.title}</span>
                      <ChevronRight className="ml-auto h-4 w-4 text-slate-300 transition-transform duration-300 group-data-[state=open]/collapsible:rotate-90 group-data-[state=open]/collapsible:text-indigo-500" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <SidebarMenuSub className="border-l border-indigo-100 ml-5 pl-2 my-1 space-y-0.5">
                      {item.items?.map((subItem) => {
                         const isSubActive = pathname === subItem.url;
                         return (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild className={`group/sub relative h-9 rounded-lg font-medium transition-all duration-200 ${isSubActive ? "text-indigo-600 bg-white shadow-sm" : "text-slate-500 hover:text-indigo-600 hover:bg-white hover:shadow-sm"}`}>
                                <Link href={subItem.url} className="flex items-center w-full pl-2">
                                  <Circle className={`absolute left-[-5px] h-1.5 w-1.5 transition-all duration-200 text-indigo-400 fill-indigo-400 ${isSubActive ? "opacity-100 scale-100" : "opacity-0 scale-0 group-hover/sub:opacity-100 group-hover/sub:scale-100"}`} />
                                  <span className={`transition-transform duration-200 ${isSubActive ? "translate-x-1" : "group-hover/sub:translate-x-1"}`}>{subItem.title}</span>
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                        )
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              ) : (
                /* If ITEM HAS NO SUBMENU → RENDER SIMPLE BUTTON */
                <SidebarMenuButton 
                    asChild 
                    tooltip={item.title} 
                    className={buttonClass} 
                    isActive={isActive}
                >
                  <Link href={item.url}>
                    {item.icon && <item.icon className={iconClass} />}
                    <span className="tracking-tight">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
