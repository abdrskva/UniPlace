import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Notifications } from "@/components/ui/Notifications";
import { Button } from "@/components/ui/button";
import { Search, Globe, Sun, Moon, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useTheme } from "next-themes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocation, Link } from "wouter";
import { useLanguage } from "@/lib/i18n";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "student" | "teacher" | "admin";
}

export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const { theme, setTheme } = useTheme();
  const [location, setLocation] = useLocation();
  const { language, setLanguage, t } = useLanguage();

  // Generate breadcrumbs
  const pathSegments = location.split('/').filter(Boolean);
  const breadcrumbs = pathSegments.map((segment, index) => {
    const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
    const isLast = index === pathSegments.length - 1;
    return { name: segment.charAt(0).toUpperCase() + segment.slice(1), path, isLast };
  });

  const handleRoleChange = (newRole: string) => {
    // Redirect to the main dashboard of the selected role
    setLocation(`/${newRole}`);
  };

  return (
    <div className="flex min-h-screen bg-muted/10">
      <Sidebar role={role} />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b bg-background/80 backdrop-blur-sm px-6 flex items-center justify-between sticky top-0 z-10">
          
          {/* Breadcrumbs & Role Switcher */}
          <div className="flex items-center gap-6">
            <div className="flex items-center text-sm text-muted-foreground">
               <Link href="/" className="hover:text-primary transition-colors">{t("home")}</Link>
               {breadcrumbs.map((crumb, i) => (
                 <div key={i} className="flex items-center">
                   <ChevronRight className="w-4 h-4 mx-1" />
                   {crumb.isLast ? (
                     <span className="font-medium text-foreground">{crumb.name}</span>
                   ) : (
                     <Link href={crumb.path} className="hover:text-primary transition-colors">{crumb.name}</Link>
                   )}
                 </div>
               ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 mr-4 bg-muted/50 p-1 rounded-lg border">
               <span className="text-xs font-medium px-2 text-muted-foreground">{t("view_as")}</span>
               <Select value={role} onValueChange={handleRoleChange}>
                 <SelectTrigger className="h-7 w-[100px] border-none shadow-none bg-transparent text-xs focus:ring-0">
                   <SelectValue placeholder="Select Role" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectItem value="student">{t("student")}</SelectItem>
                   <SelectItem value="teacher">{t("role_teacher").slice(0,-1)}</SelectItem> {/* Hack for singular */}
                   <SelectItem value="admin">{t("admin")}</SelectItem>
                 </SelectContent>
               </Select>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full"
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage('en')} className={language === 'en' ? 'bg-muted' : ''}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('ru')} className={language === 'ru' ? 'bg-muted' : ''}>Русский</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('kg')} className={language === 'kg' ? 'bg-muted' : ''}>Кыргызча</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Notifications />
            
            <Avatar className="h-8 w-8 ml-2 border cursor-pointer">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500 pb-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
