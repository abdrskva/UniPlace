import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { useState, useEffect } from "react";
import { api, Project, Application } from "@/lib/storage";
import { useToast } from "@/hooks/use-toast";

export default function StudentProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    setProjects(api.getProjects());
    setApplications(api.getApplications());
  }, []);

  const handleApply = (project: Project) => {
    const user = api.getUser(); // Mock current user
    api.applyToProject(project.id, user.id, user.name, project.title);
    setApplications(api.getApplications()); // Refresh
    toast({
      title: "Application Submitted",
      description: `You have applied to ${project.title}`,
    });
  };

  const hasApplied = (projectId: string) => {
    return applications.some(app => app.projectId === projectId);
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout role="student">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Browse Projects</h2>
          <p className="text-muted-foreground">Find and apply to internship opportunities.</p>
        </div>

        <div className="flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search projects..." 
              className="pl-9" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" /> Filter
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isApplied = hasApplied(project.id);
            const isFull = project.taken >= project.spots;

            return (
              <Card key={project.id} className="flex flex-col h-full hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline">{project.faculty}</Badge>
                    <Badge variant={isFull ? "secondary" : "default"}>
                      {project.spots - project.taken} spots left
                    </Badge>
                  </div>
                  <CardTitle className="text-xl line-clamp-2">{project.title}</CardTitle>
                  <CardDescription>Due: {new Date(project.deadline).toLocaleDateString()}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full" 
                    disabled={isApplied || isFull}
                    onClick={() => handleApply(project)}
                  >
                    {isApplied ? "Applied" : isFull ? "Full" : "Apply Now"}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
