import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Profile from "@/pages/Profile";
import StudentDashboard from "@/pages/dashboard/StudentDashboard";
import TeacherDashboard from "@/pages/dashboard/TeacherDashboard";
import AdminDashboard from "@/pages/dashboard/AdminDashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/profile" component={Profile} />
      
      {/* Dashboard Routes - utilizing wildcard matching for sidebar links to keep mockup simple */}
      <Route path="/student" component={StudentDashboard} />
      <Route path="/student/:any*" component={StudentDashboard} />
      
      <Route path="/teacher" component={TeacherDashboard} />
      <Route path="/teacher/:any*" component={TeacherDashboard} />
      
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/:any*" component={AdminDashboard} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
