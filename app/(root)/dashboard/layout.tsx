"use client";

import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar"
import { DashboardTopbar } from "@/components/dashboard/DashboardTopbar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            <SidebarProvider>
                <TooltipProvider>
                    <div className="min-h-screen flex w-full bg-background">
                        <DashboardSidebar />
                        <div className="flex-1 flex flex-col min-w-0">
                            <DashboardTopbar />
                            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
                                {children}
                            </main>
                        </div>
                    </div>
                </TooltipProvider>
            </SidebarProvider>
        </QueryClientProvider>
    )
}

export default DashboardLayout