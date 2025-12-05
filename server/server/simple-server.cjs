const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// middlewares
app.use(cors());
app.use(express.json());

// In-memory database
let projects = [];
let applications = [];

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Get all projects
app.get("/api/projects", (req, res) => {
  res.json(projects);
});

// Create new project
app.post("/api/projects", (req, res) => {
  const { title, description, group, spotsTotal, deadline } = req.body;

  const project = {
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

// Apply to project
app.post("/api/projects/:id/apply", (req, res) => {
  const projectId = Number(req.params.id);
  const { studentName } = req.body;

  const project = projects.find((p) => p.id === projectId);
  if (!project) return res.status(404).json({ error: "Project not found" });

  if (project.spotsTaken >= project.spotsTotal) {
    return res.status(400).json({ error: "No spots left" });
  }

  project.spotsTaken += 1;

  const application = {
    id: Date.now(),
    projectId,
    studentName,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  applications.push(application);

  res.status(201).json({ project, application });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});