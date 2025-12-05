// server/index.ts
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

// middlewares
app.use(cors());
app.use(express.json());

// ===== Типы данных =====
interface Project {
  id: number;
  title: string;
  description: string;
  group: string;
  spotsTotal: number;
  spotsTaken: number;
  deadline: string;
}

interface Application {
  id: number;
  projectId: number;
  studentName: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

// ===== "База данных" в памяти (для учебы) =====
let projects: Project[] = [];
let applications: Application[] = [];

// ===== Маршруты =====

// Проверка, что бэкенд жив
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Получить все проекты (для студента / препода / админа)
app.get("/api/projects", (req, res) => {
  res.json(projects);
});

// Создать проект (преподаватель)
app.post("/api/projects", (req, res) => {
  const { title, description, group, spotsTotal, deadline } = req.body;

  const project: Project = {
    id: Date.now(),
    title,
    description: description || "",
    group: group || "",
    spotsTotal: Number(spotsTotal) || 0,
    spotsTaken: 0,
    deadline: deadline || "",
  };

  projects.push(project);
  res.status(201).json(project);
});

// Обновить проект
app.put("/api/projects/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, description, group, spotsTotal, deadline } = req.body;

  const project = projects.find((p) => p.id === id);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }

  project.title = title ?? project.title;
  project.description = description ?? project.description;
  project.group = group ?? project.group;
  project.spotsTotal =
    spotsTotal !== undefined ? Number(spotsTotal) : project.spotsTotal;
  project.deadline = deadline ?? project.deadline;

  res.json(project);
});

// Удалить проект
app.delete("/api/projects/:id", (req, res) => {
  const id = Number(req.params.id);
  projects = projects.filter((p) => p.id !== id);

  // удаляем связанные заявки
  applications = applications.filter((a) => a.projectId !== id);

  res.json({ success: true });
});

// Студент откликается на проект
app.post("/api/projects/:id/apply", (req, res) => {
  const projectId = Number(req.params.id);
  const { studentName } = req.body;

  const project = projects.find((p) => p.id === projectId);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }

  if (project.spotsTaken >= project.spotsTotal) {
    return res.status(400).json({ error: "No spots left" });
  }

  project.spotsTaken += 1;

  const application: Application = {
    id: Date.now(),
    projectId,
    studentName: studentName || "Student",
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  applications.push(application);

  res.status(201).json({
    success: true,
    project,
    application,
  });
});

// Получить все заявки (для демонстрации)
app.get("/api/applications", (req, res) => {
  res.json(applications);
});

// ===== Запуск сервера =====
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
