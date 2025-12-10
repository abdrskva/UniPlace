// client/src/pages/dashboard/StudentDashboard.tsx
import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";

import { useMe } from "@/lib/useMe";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { api, Project, Application, Deadline } from "@/lib/storage";
import { Calendar as CalendarIcon, AlertCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { useLanguage } from "@/lib/i18n";

export default function StudentDashboard() {
  const { user, loading } = useMe();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [projects, setProjects] = useState<Project[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);

  // ----- Проверка роли / редиректы -----
  useEffect(() => {
    if (loading) return;

    // не авторизован → на логин
    if (!user) {
      setLocation("/login");
      return;
    }

    // если зашёл teacher/admin → в их дашборды
    if (user.role === "teacher") {
      setLocation("/teacher");
      return;
    }
    if (user.role === "admin") {
      setLocation("/admin");
      return;
    }
  }, [user, loading, setLocation]);

  // Пока проверяем доступ — показываем заглушку
  if (loading || !user || user.role !== "student") {
    return <div className="p-6">Checking access...</div>;
  }

  // ----- Загрузка данных для студента -----
  useEffect(() => {
    setProjects(api.getProjects());

    const allApps = api.getApplications();
    setApplications(
      user ? allApps.filter((a) => a.studentId === user.id) : []
    );

    setDeadlines(api.getDeadlines());
  }, [user]);

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">
            {t("student_dashboard")}
          </h2>
          <Button asChild>
            <Link href="/student/projects">{t("find_project")}</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Левая часть (2 колонки) */}
          <div className="md:col-span-2 space-y-6">
            {/* Прогресс */}
            <Card>
              <CardHeader>
                <CardTitle>{t("internship_progress")}</CardTitle>
                <CardDescription>{t("track_progress")}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{t("progress")}</span>
                    <span className="font-bold">65%</span>
                  </div>
                  <Progress value={65} className="h-3" />
                  <p className="text-xs text-muted-foreground pt-2">
                    You need 35 more hours to complete your internship
                    requirement.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Заявки */}
            <Card>
              <CardHeader>
                <CardTitle>{t("recent_apps")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.slice(0, 3).map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-muted/20 transition-colors"
                    >
                      <div className="space-y-1">
                        <h4 className="font-semibold">{app.projectTitle}</h4>
                        <p className="text-sm text-muted-foreground">
                          {t("applied")}{" "}
                          {new Date(app.date).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge
                        variant={
                          app.status === "Approved"
                            ? "default"
                            : app.status === "Rejected"
                            ? "destructive"
                            : "secondary"
                        }
                        className={
                          app.status === "Approved"
                            ? "bg-green-500 hover:bg-green-600"
                            : ""
                        }
                      >
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                  {applications.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      No applications yet.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Проекты */}
            <Card>
              <CardHeader>
                <CardTitle>{t("rec_projects")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projects.slice(0, 3).map((project) => (
                    <div
                      key={project.id}
                      className="p-4 border rounded-lg space-y-3"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-lg">
                            {project.title}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {project.group}
                          </p>
                        </div>
                        <Badge
                          variant={
                            project.taken >= project.spots
                              ? "destructive"
                              : "outline"
                          }
                        >
                          {project.taken >= project.spots
                            ? t("full")
                            : `${project.taken} / ${project.spots} ${t(
                                "spots_left"
                              )}`}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {project.description}
                      </p>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-full mt-2"
                        asChild
                      >
                        <Link href="/student/projects">
                          {t("view_details")}
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Правая колонка – календарь дедлайнов */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" /> {t("deadlines")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border shadow-sm"
                />
                <div className="mt-4 space-y-3">
                  {deadlines.slice(0, 3).map((d) => (
                    <div
                      key={d.id}
                      className="flex items-start gap-3 text-sm"
                    >
                      <AlertCircle
                        className={`w-4 h-4 mt-0.5 ${
                          d.status === "Overdue"
                            ? "text-red-500"
                            : "text-orange-500"
                        }`}
                      />
                      <div>
                        <p className="font-medium">{d.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(d.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}