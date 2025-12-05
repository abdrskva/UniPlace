import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { mockProjects, mockApplications } from "@/lib/mockData";
import { Calendar as CalendarIcon, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";

export default function StudentDashboard() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Student Dashboard</h2>
          <Button>Find New Project</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Content - Left 2 Columns */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Progress Section */}
            <Card>
              <CardHeader>
                <CardTitle>Internship Progress</CardTitle>
                <CardDescription>Track your progress towards completion.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-bold">65%</span>
                  </div>
                  <Progress value={65} className="h-3" />
                  <p className="text-xs text-muted-foreground pt-2">You need 35 more hours to complete your internship requirement.</p>
                </div>
              </CardContent>
            </Card>

            {/* Active Applications */}
            <Card>
              <CardHeader>
                <CardTitle>My Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApplications.map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-muted/20 transition-colors">
                      <div className="space-y-1">
                        <h4 className="font-semibold">{app.projectTitle}</h4>
                        <p className="text-sm text-muted-foreground">Applied on {app.date}</p>
                      </div>
                      <Badge 
                        variant={app.status === 'Approved' ? 'default' : app.status === 'Rejected' ? 'destructive' : 'secondary'}
                        className={app.status === 'Approved' ? 'bg-green-500 hover:bg-green-600' : ''}
                      >
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Available Projects */}
            <Card>
              <CardHeader>
                <CardTitle>Recommended Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockProjects.slice(0, 3).map((project) => (
                    <div key={project.id} className="p-4 border rounded-lg space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                           <h4 className="font-semibold text-lg">{project.title}</h4>
                           <p className="text-sm text-muted-foreground">{project.faculty}</p>
                        </div>
                        <Badge variant="outline">{project.spots} spots left</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex gap-2">
                          {project.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                          ))}
                        </div>
                        <Button size="sm">View Details</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" /> Deadlines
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
                  <div className="flex items-start gap-3 text-sm">
                     <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5" />
                     <div>
                        <p className="font-medium">Project Proposal Due</p>
                        <p className="text-xs text-muted-foreground">Tomorrow, 11:59 PM</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                     <Clock className="w-4 h-4 text-blue-500 mt-0.5" />
                     <div>
                        <p className="font-medium">Weekly Report</p>
                        <p className="text-xs text-muted-foreground">Friday, 5:00 PM</p>
                     </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
