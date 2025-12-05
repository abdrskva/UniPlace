import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FolderOpen,
  Calendar,
  MessageSquare,
  Users,
  FileText,
  Settings,
  LogOut,
  PieChart,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface SidebarProps {
  role: "student" | "teacher" | "admin";
}

export function Sidebar({ role }: SidebarProps) {
  const [location] = useLocation();

  const commonLinks = [
    { name: "Dashboard", href: `/${role}`, icon: LayoutDashboard },
    { name: "Profile", href: "/profile", icon: Users },
  ];

  const roleLinks = {
    student: [
      { name: "Projects", href: "/student/projects", icon: FolderOpen },
      { name: "My Applications", href: "/student/applications", icon: FileText },
      { name: "Calendar", href: "/student/calendar", icon: Calendar },
      { name: "Chat", href: "/student/chat", icon: MessageSquare },
    ],
    teacher: [
      { name: "My Projects", href: "/teacher/projects", icon: FolderOpen },
      { name: "Applications", href: "/teacher/applications", icon: FileText },
      { name: "Statistics", href: "/teacher/stats", icon: PieChart },
      { name: "Calendar", href: "/teacher/calendar", icon: Calendar },
      { name: "Chat", href: "/teacher/chat", icon: MessageSquare },
    ],
    admin: [
      { name: "All Students", href: "/admin/students", icon: Users },
      { name: "All Projects", href: "/admin/projects", icon: FolderOpen },
      { name: "Reports", href: "/admin/reports", icon: FileText },
      { name: "Settings", href: "/admin/settings", icon: Settings },
    ],
  };

  const links = [...commonLinks, ...roleLinks[role]];

  return (
    <aside className="w-64 border-r bg-sidebar h-screen sticky top-0 hidden md:flex flex-col">
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">U</span>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-sidebar-foreground">
            UniPlace
          </span>
        </Link>
      </div>

      <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        <div className="mb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Menu
        </div>
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href;
          
          return (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all group",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-current" : "text-muted-foreground group-hover:text-current")} />
              {link.name}
              {isActive && <ChevronRight className="w-4 h-4 ml-auto opacity-50" />}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t bg-sidebar/50">
        <div className="flex items-center gap-3 mb-4 px-2">
          <Avatar className="h-9 w-9 border">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-medium">User Name</span>
            <span className="text-xs text-muted-foreground capitalize">{role}</span>
          </div>
        </div>
        
        <Button variant="outline" className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10 hover:border-destructive/20" size="sm" asChild>
          <Link href="/login">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Link>
        </Button>
      </div>
    </aside>
  );
}
