// client/src/pages/dashboard/TeacherDashboard.tsx
import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";

import { useMe } from "@/lib/useMe";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Users, BarChart3 } from "lucide-react";
import { api, Project, Application } from "@/lib/storage";
import { useLanguage } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";

export default function TeacherDashboard() {
  const { user, loading } = useMe();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const [projects, setProjects] = useState<Project[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  // ---- Проверка доступа по роли ----
  useEffect(() => {
    if (loading) return;

    // не залогинен → на логин
    if (!user) {
      setLocation("/login");
      return;
    }

    // залогинен, но не teacher → перенаправляем по роли
    if (user.role === "student") {
      setLocation("/student");
    } else if (user.role === "admin") {
      setLocation("/admin");
    }
  }, [user, loading, setLocation]);

  // Пока проверяем/редиректим — показываем заглушку
  if (loading || !user || user.role !== "teacher") {
    return <div className="p-6">Checking access...</div>;
  }

  // ---- Загрузка данных для teacher ----
  useEffect(() => {
    setProjects(api.getProjects());
    setApplications(api.getApplications());
  }, []);

  const pendingApps = applications.filter((a) => a.status === "Pending").length;

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">
            {t("teacher_dashboard")}
          </h2>
          <Button asChild>
            <Link href="/teacher/projects">
              <Plus className="w-4 h-4 mr-2" /> {t("manage_projects")}
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t("active_projects")}
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{projects.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t("pending_apps")}
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingApps}</div>
              <p className="text-xs text-muted-foreground">
                {t("requires_attention")}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t("total_students")}
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent projects */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t("recent_projects")}</CardTitle>
              <Button variant="link" asChild>
                <Link href="/teacher/projects">{t("view_all")}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projects.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{p.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {p.taken} / {p.spots} spots taken
                      </p>
                    </div>
                    <div
                      className={`text-sm font-medium ${
                        p.taken >= p.spots ? "text-red-500" : "text-green-500"
                      }`}
                    >
                      {p.taken >= p.spots ? t("full") : "Open"}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent applications */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t("recent_apps")}</CardTitle>
              <Button variant="link" asChild>
                <Link href="/teacher/applications">{t("view_all")}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {applications.slice(0, 4).map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{app.studentName}</p>
                      <p className="text-sm text-muted-foreground">
                        {app.projectTitle}
                      </p>
                    </div>
                    <Badge
                      variant={
                        app.status === "Pending" ? "outline" : "default"
                      }
                    >
                      {app.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}