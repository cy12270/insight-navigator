
"use client";

import { DocumentSidebar } from "@/components/dashboard/DocumentSidebar";
import { ChatInterface } from "@/components/dashboard/ChatInterface";
import { useSidebar, SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LayoutDashboard, LogOut, Settings, Bell, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="flex h-screen w-full bg-[#13072C] overflow-hidden">
      {/* Mini Sidebar for Navigation */}
      <aside className="w-16 border-r flex flex-col items-center py-6 bg-[#0E0520] gap-8 shrink-0">
        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/20">
          <LayoutDashboard className="w-6 h-6 text-white" />
        </div>
        
        <nav className="flex-1 flex flex-col gap-4">
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-accent">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-accent">
            <HelpCircle className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-accent">
            <Settings className="w-5 h-5" />
          </Button>
        </nav>

        <div className="flex flex-col gap-4 items-center">
          <Avatar className="w-8 h-8 border border-white/10">
            <AvatarImage src="https://picsum.photos/seed/user123/100/100" />
            <AvatarFallback>IN</AvatarFallback>
          </Avatar>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
            <LogOut className="w-5 h-5" />
          </Button>
        </div>
      </aside>

      {/* Main Content Areas */}
      <DocumentSidebar />
      <main className="flex-1 bg-gradient-to-br from-[#13072C] to-[#1A0B3D]">
        <ChatInterface />
      </main>
    </div>
  );
}
