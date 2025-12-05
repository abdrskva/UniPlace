import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/lib/i18n"; // Added LanguageProvider

import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Profile from "@/pages/Profile";

// Student Pages
import StudentDashboard from "@/pages/dashboard/StudentDashboard";
import StudentProjects from "@/pages/dashboard/StudentProjects";
import StudentApplications from "@/pages/dashboard/StudentApplications";
import CalendarPage from "@/pages/dashboard/CalendarPage";
import ChatPage from "@/pages/dashboard/ChatPage";

// Teacher Pages
import TeacherDashboard from "@/pages/dashboard/TeacherDashboard";
import TeacherProjects from "@/pages/dashboard/TeacherProjects";
import TeacherApplications from "@/pages/dashboard/TeacherApplications";

// Admin Pages
import AdminDashboard from "@/pages/dashboard/AdminDashboard";
import AdminProjects from "@/pages/dashboard/AdminProjects";
import AdminStudents from "@/pages/dashboard/AdminStudents";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/profile" component={Profile} />
      
      {/* Student Routes */}
      <Route path="/student" component={StudentDashboard} />
      <Route path="/student/projects" component={StudentProjects} />
      <Route path="/student/applications" component={StudentApplications} />
      <Route path="/student/calendar">
        {() => <CalendarPage role="student" />}
      </Route>
      <Route path="/student/chat">
        {() => <ChatPage role="student" />}
      </Route>

      {/* Teacher Routes */}
      <Route path="/teacher" component={TeacherDashboard} />
      <Route path="/teacher/projects" component={TeacherProjects} />
      <Route path="/teacher/applications" component={TeacherApplications} />
      <Route path="/teacher/stats" component={TeacherDashboard} />
      <Route path="/teacher/calendar">
        {() => <CalendarPage role="teacher" />}
      </Route>
      <Route path="/teacher/chat">
        {() => <ChatPage role="teacher" />}
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/projects" component={AdminProjects} />
      <Route path="/admin/students" component={AdminStudents} />
      <Route path="/admin/reports" component={AdminDashboard} />
      <Route path="/admin/settings" component={AdminDashboard} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <LanguageProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Router />
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
