import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, MoreHorizontal } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect } from "react";
import { api, Project } from "@/lib/storage";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/i18n";

export default function TeacherProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", group: "", spots: 3, deadline: "" });
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    setProjects(api.getProjects());
  }, []);

  const handleSubmit = () => {
    if (editingProject) {
      api.updateProject(editingProject.id, formData);
      toast({ title: "Project Updated" });
    } else {
      api.createProject({
        ...formData,
        status: "Open",
        tags: [],
        teacherId: "t1" // Mock ID
      });
      toast({ title: "Project Created" });
    }
    setProjects(api.getProjects());
    setIsDialogOpen(false);
    setEditingProject(null);
    setFormData({ title: "", description: "", group: "", spots: 3, deadline: "" });
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      group: project.group,
      spots: project.spots,
      deadline: project.deadline
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    api.deleteProject(id);
    setProjects(api.getProjects());
    toast({ title: "Project Deleted", variant: "destructive" });
  };

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{t("manage_projects")}</h2>
            <p className="text-muted-foreground">{t("role_teacher_desc")}</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { setEditingProject(null); setFormData({ title: "", description: "", group: "", spots: 3, deadline: "" }); }}>
                <Plus className="w-4 h-4 mr-2" /> {t("create_project")}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>{editingProject ? t("edit_project") : t("create_new_project")}</DialogTitle>
                <DialogDescription>{t("fill_details")}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>{t("project_title")}</Label>
                  <Input 
                    value={formData.title} 
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t("desc")}</Label>
                  <Textarea 
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{t("group")}</Label>
                    <Input 
                      value={formData.group}
                      onChange={(e) => setFormData({...formData, group: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("spots")}</Label>
                    <Input 
                      type="number" 
                      value={formData.spots}
                      onChange={(e) => setFormData({...formData, spots: parseInt(e.target.value)})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>{t("deadline")}</Label>
                  <Input 
                    type="date" 
                    value={formData.deadline}
                    onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleSubmit}>{editingProject ? t("save") : t("create_project")}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("project_title")}</TableHead>
                  <TableHead>{t("status")}</TableHead>
                  <TableHead>{t("spots")}</TableHead>
                  <TableHead>{t("deadline")}</TableHead>
                  <TableHead className="text-right">{t("actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((project) => (
                  <TableRow key={project.id}>
                    <TableCell className="font-medium">{project.title}</TableCell>
                    <TableCell>{project.status}</TableCell>
                    <TableCell>{project.taken} / {project.spots}</TableCell>
                    <TableCell>{new Date(project.deadline).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(project)}>
                            <Edit className="w-4 h-4 mr-2" /> {t("edit")}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(project.id)}>
                            <Trash2 className="w-4 h-4 mr-2" /> {t("delete")}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
