import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Plus, Clock, AlertCircle, CheckCircle2, Edit, Trash2, MoreHorizontal } from "lucide-react";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/lib/i18n";

interface CalendarPageProps {
  role: Role;
}

export default function CalendarPage({ role }: CalendarPageProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingDeadline, setEditingDeadline] = useState<Deadline | null>(null);
  const [formData, setFormData] = useState({ title: "", date: "", status: "Upcoming" as const });
  const { t } = useLanguage();

  const canEdit = role === "teacher" || role === "admin";

  useEffect(() => {
    setDeadlines(api.getDeadlines());
  }, []);

  const handleSave = () => {
    if (formData.title && formData.date) {
      if (editingDeadline) {
         api.updateDeadline(editingDeadline.id, formData);
      } else {
         api.addDeadline(formData);
      }
      setDeadlines(api.getDeadlines());
      setIsAddOpen(false);
      setEditingDeadline(null);
      setFormData({ title: "", date: "", status: "Upcoming" });
    }
  };

  const handleEdit = (deadline: Deadline) => {
     setEditingDeadline(deadline);
     setFormData({
        title: deadline.title,
        date: deadline.date,
        status: deadline.status as any
     });
     setIsAddOpen(true);
  };

  const handleDelete = (id: string) => {
     api.deleteDeadline(id);
     setDeadlines(api.getDeadlines());
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "Upcoming": return "text-blue-500";
      case "Overdue": return "text-red-500";
      case "On Track": return "text-green-500";
      case "Due Soon": return "text-yellow-500";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case "Upcoming": return Clock;
      case "Overdue": return AlertCircle;
      case "On Track": return CheckCircle2;
      case "Due Soon": return AlertCircle;
      default: return Clock;
    }
  };

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{t("calendar_deadlines")}</h2>
            <p className="text-muted-foreground">{t("track_milestones")}</p>
          </div>
          {canEdit && (
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => { setEditingDeadline(null); setFormData({ title: "", date: "", status: "Upcoming" }) }}>
                  <Plus className="w-4 h-4 mr-2" /> {t("add_deadline")}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingDeadline ? "Edit Deadline" : t("add_deadline")}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>{t("title")}</Label>
                    <Input 
                      placeholder="e.g. Final Report Submission" 
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("date")}</Label>
                    <Input 
                      type="date" 
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("status")}</Label>
                    <Select 
                      value={formData.status} 
                      onValueChange={(val: any) => setFormData({...formData, status: val})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Upcoming">{t("upcoming")}</SelectItem>
                        <SelectItem value="On Track">{t("on_track")}</SelectItem>
                        <SelectItem value="Overdue">{t("overdue")}</SelectItem>
                        <SelectItem value="Due Soon">{t("due_soon")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleSave}>{t("save_deadline")}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>{t("upcoming_deadlines")}</CardTitle>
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
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                        {canEdit && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleEdit(item)}>
                                        <Edit className="w-4 h-4 mr-2" /> {t("edit")}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(item.id)}>
                                        <Trash2 className="w-4 h-4 mr-2" /> {t("delete")}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        )}
                      </div>
                    </div>
                  );
                })}
                {deadlines.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">{t("no_deadlines")}</div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("calendar")}</CardTitle>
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
