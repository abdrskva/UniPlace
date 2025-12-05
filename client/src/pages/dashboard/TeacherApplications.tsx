import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";
import { useState, useEffect } from "react";
import { api, Application } from "@/lib/storage";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/i18n";

export default function TeacherApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    setApplications(api.getApplications());
  }, []);

  const handleStatusChange = (id: string, status: "Approved" | "Rejected") => {
    api.updateApplicationStatus(id, status);
    setApplications(api.getApplications());
    toast({
      title: `Application ${status}`,
      variant: status === "Rejected" ? "destructive" : "default"
    });
  };

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t("student_apps")}</h2>
          <p className="text-muted-foreground">{t("review_apps")}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t("pending_review")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("student")}</TableHead>
                  <TableHead>{t("project")}</TableHead>
                  <TableHead>{t("date")}</TableHead>
                  <TableHead>{t("status")}</TableHead>
                  <TableHead className="text-right">{t("actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.studentName}</TableCell>
                    <TableCell>{app.projectTitle}</TableCell>
                    <TableCell>{new Date(app.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge variant={app.status === "Pending" ? "outline" : app.status === "Approved" ? "default" : "destructive"}>
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      {app.status === "Pending" && (
                        <>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-green-600" onClick={() => handleStatusChange(app.id, "Approved")}>
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-red-600" onClick={() => handleStatusChange(app.id, "Rejected")}>
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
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
