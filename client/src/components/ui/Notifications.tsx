import { Bell } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function Notifications() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-background"></span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="flex flex-col items-start p-3 gap-1 cursor-pointer">
          <span className="font-medium text-sm">New Application</span>
          <span className="text-xs text-muted-foreground">Alice applied for "AI Chatbot"</span>
          <span className="text-[10px] text-muted-foreground/60">2 mins ago</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="flex flex-col items-start p-3 gap-1 cursor-pointer">
          <span className="font-medium text-sm">Project Approved</span>
          <span className="text-xs text-muted-foreground">Your "IoT System" project was approved</span>
          <span className="text-[10px] text-muted-foreground/60">1 hour ago</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="justify-center text-primary font-medium">
          View all notifications
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
