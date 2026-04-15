"use client"

import { Bell, Search, ChevronDown, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { Badge } from "@/components/ui/badge";
import UserDropdown from "../UserDropdown";

export function DashboardTopbar() {
  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 gap-4 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rechercher patients, rendez-vous..."
            className="pl-9 w-64 lg:w-80 h-9 bg-muted/50 border-0 focus-visible:ring-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative cursor-pointer">
          <Bell className="h-4.5 w-4.5" />
          <Badge className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center text-[10px] gradient-bg border-0">
            3
          </Badge>
        </Button>

        <UserDropdown />
      </div>
    </header>
  );
}
