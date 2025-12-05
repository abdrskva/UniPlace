import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockStats } from "@/lib/mockData";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const data = [
  { name: 'CS', students: 400 },
  { name: 'Eng', students: 300 },
  { name: 'Bus', students: 200 },
  { name: 'Arts', students: 150 },
  { name: 'Med', students: 100 },
];

const pieData = [
  { name: 'Active', value: 42, color: 'hsl(var(--chart-1))' },
  { name: 'Completed', value: 30, color: 'hsl(var(--chart-2))' },
  { name: 'Pending', value: 13, color: 'hsl(var(--chart-3))' },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">University Overview</h2>
          <div className="flex gap-2">
            <Button variant="outline">
              <FileText className="w-4 h-4 mr-2" /> Generate Report
            </Button>
            <Button>
              <Download className="w-4 h-4 mr-2" /> Export PDF
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {Object.entries(mockStats).slice(0, 4).map(([key, value]) => (
            <Card key={key}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Students by Faculty</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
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
              <CardTitle>Project Status Distribution</CardTitle>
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
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 text-sm">
                 {pieData.map((entry) => (
                   <div key={entry.name} className="flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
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
             <CardTitle>System Settings</CardTitle>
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
