import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Plus, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { useState, useEffect } from "react";
import { api, Deadline, Role } from "@/lib/storage";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CalendarPageProps {
  role: Role;
}

export default function CalendarPage({ role }: CalendarPageProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newDeadline, setNewDeadline] = useState({ title: "", date: "", status: "Upcoming" as const });

  const canEdit = role === "teacher" || role === "admin";

  useEffect(() => {
    setDeadlines(api.getDeadlines());
  }, []);

  const handleAddDeadline = () => {
    if (newDeadline.title && newDeadline.date) {
      const added = api.addDeadline(newDeadline);
      setDeadlines([added, ...deadlines]);
      setIsAddOpen(false);
      setNewDeadline({ title: "", date: "", status: "Upcoming" });
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "Upcoming": return "text-blue-500";
      case "Overdue": return "text-red-500";
      case "On Track": return "text-green-500";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case "Upcoming": return Clock;
      case "Overdue": return AlertCircle;
      case "On Track": return CheckCircle2;
      default: return Clock;
    }
  };

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Calendar & Deadlines</h2>
            <p className="text-muted-foreground">Track important project milestones.</p>
          </div>
          {canEdit && (
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" /> Add Deadline
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Deadline</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input 
                      placeholder="e.g. Final Report Submission" 
                      value={newDeadline.title}
                      onChange={(e) => setNewDeadline({...newDeadline, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input 
                      type="date" 
                      value={newDeadline.date}
                      onChange={(e) => setNewDeadline({...newDeadline, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select 
                      value={newDeadline.status} 
                      onValueChange={(val: any) => setNewDeadline({...newDeadline, status: val})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Upcoming">Upcoming</SelectItem>
                        <SelectItem value="On Track">On Track</SelectItem>
                        <SelectItem value="Overdue">Overdue</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddDeadline}>Save Deadline</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Upcoming Deadlines</CardTitle>
              <CardDescription>List of all scheduled events and submissions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deadlines.map((item) => {
                  const Icon = getStatusIcon(item.status);
                  return (
                    <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-muted/20 transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-full bg-muted group-hover:bg-background ${getStatusColor(item.status)}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{item.title}</h4>
                          <p className="text-sm text-muted-foreground">Due: {new Date(item.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                    </div>
                  );
                })}
                {deadlines.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">No deadlines found.</div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Calendar View</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border shadow-sm"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
