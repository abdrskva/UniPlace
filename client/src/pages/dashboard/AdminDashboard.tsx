import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Settings } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { api } from "@/lib/storage";
import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    totalApplications: 0,
    pendingApplications: 0
  });
  const { t } = useLanguage();

  useEffect(() => {
    const projects = api.getProjects();
    const apps = api.getApplications();
    
    setStats({
      totalProjects: projects.length,
      activeProjects: projects.filter(p => p.status === "Open").length,
      totalApplications: apps.length,
      pendingApplications: apps.filter(a => a.status === "Pending").length
    });
  }, []);

  const pieData = [
    { name: 'Active', value: stats.activeProjects },
    { name: 'Completed', value: stats.totalProjects - stats.activeProjects },
  ];

  // Mock faculty data
  const barData = [
    { name: 'CS', students: 150 },
    { name: 'Eng', students: 120 },
    { name: 'Bus', students: 90 },
    { name: 'Arts', students: 60 },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">{t("uni_overview")}</h2>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" /> {t("gen_report")}
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" /> {t("export_pdf")}
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">{t("total_projects")}</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold">{stats.totalProjects}</div></CardContent>
          </Card>
          <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">{t("active_projects")}</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold">{stats.activeProjects}</div></CardContent>
          </Card>
          <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">{t("total_apps")}</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold">{stats.totalApplications}</div></CardContent>
          </Card>
          <Card>
             <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">{t("pending_review")}</CardTitle></CardHeader>
             <CardContent><div className="text-2xl font-bold">{stats.pendingApplications}</div></CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>{t("students_by_faculty")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                    <XAxis dataKey="name" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                      itemStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Bar dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("project_status_dist")}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 text-sm">
                 {pieData.map((entry, index) => (
                   <div key={entry.name} className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                     <span>{entry.name}</span>
                   </div>
                 ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity Table */}
        <Card>
          <CardHeader>
             <CardTitle>{t("system_settings")}</CardTitle>
             <CardDescription>Global configurations for the academic year.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 border rounded-lg flex items-center justify-between">
                   <div>
                      <h4 className="font-medium">Academic Year</h4>
                      <p className="text-sm text-muted-foreground">2024 - 2025</p>
                   </div>
                   <Button variant="ghost" size="icon"><Settings className="w-4 h-4" /></Button>
                </div>
                <div className="p-4 border rounded-lg flex items-center justify-between">
                   <div>
                      <h4 className="font-medium">Current Semester</h4>
                      <p className="text-sm text-muted-foreground">Spring 2025</p>
                   </div>
                   <Button variant="ghost" size="icon"><Settings className="w-4 h-4" /></Button>
                </div>
                <div className="p-4 border rounded-lg flex items-center justify-between">
                   <div>
                      <h4 className="font-medium">System Reminders</h4>
                      <p className="text-sm text-muted-foreground">Enabled (Weekly)</p>
                   </div>
                   <Button variant="ghost" size="icon"><Settings className="w-4 h-4" /></Button>
                </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
