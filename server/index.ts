// server/index.ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import bcrypt from "bcryptjs";

import { db } from "./db";
import { sql, eq } from "drizzle-orm";
import { users, projects, applications } from "./schema";
import { sendApplicationNotification } from "./email";

const app = express();
const PORT = 3000;

// ===== MIDDLEWARES =====
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // в dev можно false
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24, // 1 день
    },
  })
);

// ===== ТИПЫ ДЛЯ СЕССИИ =====
type SessionUser = {
  id: number;
  email: string;
  role: string;
};

function getSessionUser(req: express.Request): SessionUser | undefined {
  return (req.session as any)?.user;
}

// Middleware: требуется авторизация
function requireAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  const user = getSessionUser(req);
  if (!user) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  next();
}

// Middleware: требуется роль admin
function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  const user = getSessionUser(req);
  if (!user || user.role !== "admin") {
    return res.status(403).json({ error: "Forbidden" });
  }
  next();
}

// ===== HEALTH-CHECK С БАЗОЙ =====
app.get("/api/health", async (req, res) => {
  try {
    const result = await db.execute(sql`SELECT 1 + 1 AS sum`);
    res.json({ ok: true, db: result.rows[0].sum });
  } catch (err) {
    console.error("DB error in /api/health:", err);
    res.status(500).json({ ok: false, error: "DB error" });
  }
});

// ===== ПРОСТАЯ ПРОВЕРКА БЭКА =====
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// ===== AUTH =====

// Регистрация
app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, password, fullName, role } = req.body as {
      email: string;
      password: string;
      fullName: string;
      role?: string;
    };

    if (!email || !password || !fullName) {
      return res
        .status(400)
        .json({ error: "email, password, fullName required" });
    }

    // Проверяем, нет ли уже такого пользователя
    const existing = await db.select().from(users).where(eq(users.email, email));
    if (existing.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [inserted] = await db
      .insert(users)
      .values({
        email,
        passwordHash,
        fullName,
        role: role ?? "student", // student / teacher / admin
      })
      .returning();

    // Кладём пользователя в сессию
    (req.session as any).user = {
      id: inserted.id,
      email: inserted.email,
      role: inserted.role,
    };

    res.status(201).json({
      id: inserted.id,
      email: inserted.email,
      fullName: inserted.fullName,
      role: inserted.role,
    });
  } catch (err) {
    console.error("POST /api/auth/register error:", err);
    res.status(500).json({ error: "Failed to register" });
  }
});

// Логин
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body as {
      email: string;
      password: string;
    };

    if (!email || !password) {
      return res.status(400).json({ error: "email and password required" });
    }

    const [user] = await db.select().from(users).where(eq(users.email, email));
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    (req.session as any).user = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    res.json({
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
    });
  } catch (err) {
    console.error("POST /api/auth/login error:", err);
    res.status(500).json({ error: "Failed to login" });
  }
});

// Текущий пользователь
app.get("/api/auth/me", (req, res) => {
  const user = getSessionUser(req) ?? null;
  res.json({ user });
});

// Logout
app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});

// ===== ПРОЕКТЫ =====

type ProjectRow = typeof projects.$inferSelect;
type NewProject = typeof projects.$inferInsert;

type ApplicationRow = typeof applications.$inferSelect;
type NewApplication = typeof applications.$inferInsert;

// Получить все проекты
app.get("/api/projects", async (req, res) => {
  try {
    const allProjects: ProjectRow[] = await db
      .select()
      .from(projects)
      .orderBy(projects.createdAt);

    res.json(allProjects);
  } catch (err) {
    console.error("GET /api/projects error:", err);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// Создать проект (логика прав доступа — по желанию можно повесить requireAuth / requireAdmin)
app.post("/api/projects", async (req, res) => {
  try {
    const { title, description, group, spotsTotal, deadline } = req.body;

    const newProject: NewProject = {
      title,
      description: description ?? "",
      group: group ?? "",
      spotsTotal: Number(spotsTotal) || 0,
      spotsTaken: 0,
      deadline: deadline ?? "",
    };

    const [inserted] = await db
      .insert(projects)
      .values(newProject)
      .returning();

    res.status(201).json(inserted);
  } catch (err) {
    console.error("POST /api/projects error:", err);
    res.status(500).json({ error: "Failed to create project" });
  }
});

// Обновить проект
app.put("/api/projects/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, description, group, spotsTotal, deadline } = req.body;

    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id));

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    const updatedData: Partial<NewProject> = {
      title: title ?? project.title,
      description: description ?? project.description,
      group: group ?? project.group,
      spotsTotal:
        spotsTotal !== undefined ? Number(spotsTotal) : project.spotsTotal,
      deadline: deadline ?? project.deadline,
      spotsTaken: project.spotsTaken,
    };

    const [updated] = await db
      .update(projects)
      .set(updatedData)
      .where(eq(projects.id, id))
      .returning();

    res.json(updated);
  } catch (err) {
    console.error("PUT /api/projects/:id error:", err);
    res.status(500).json({ error: "Failed to update project" });
  }
});

// Удалить проект + связанные заявки
app.delete("/api/projects/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    await db.delete(applications).where(eq(applications.projectId, id));
    await db.delete(projects).where(eq(projects.id, id));

    res.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/projects/:id error:", err);
    res.status(500).json({ error: "Failed to delete project" });
  }
});

// ===== ЗАЯВКИ =====

// Студент подаёт заявку на проект
app.post("/api/projects/:id/apply", async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const { studentName } = req.body as { studentName?: string };

    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.id, projectId));

    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }

    if (project.spotsTaken >= project.spotsTotal) {
      return res.status(400).json({ error: "No spots left" });
    }

    const [updatedProject] = await db
      .update(projects)
      .set({ spotsTaken: project.spotsTaken + 1 })
      .where(eq(projects.id, projectId))
      .returning();

    const newApplication: NewApplication = {
      projectId,
      studentName: studentName || "Student",
      status: "pending",
    };

    const [insertedApplication] = await db
      .insert(applications)
      .values(newApplication)
      .returning();

    // Письмо-преподу (если настроен SMTP)
    sendApplicationNotification({
      projectTitle: project.title,
      studentName: studentName || "Student",
    }).catch((err) => {
      console.error("Email send error:", err);
    });

    res.status(201).json({
      success: true,
      project: updatedProject,
      application: insertedApplication,
    });
  } catch (err) {
    console.error("POST /api/projects/:id/apply error:", err);
    res.status(500).json({ error: "Failed to apply" });
  }
});

// Получить все заявки (обычный)
app.get("/api/applications", async (req, res) => {
  try {
    const allApplications: ApplicationRow[] = await db
      .select()
      .from(applications)
      .orderBy(applications.createdAt);

    res.json(allApplications);
  } catch (err) {
    console.error("GET /api/applications error:", err);
    res.status(500).json({ error: "Failed to fetch applications" });
  }
});

// Только для админа: все заявки
app.get("/api/admin/applications", requireAdmin, async (req, res) => {
  try {
    const allApplications: ApplicationRow[] = await db
      .select()
      .from(applications)
      .orderBy(applications.createdAt);

    res.json(allApplications);
  } catch (err) {
    console.error("GET /api/admin/applications error:", err);
    res.status(500).json({ error: "Failed to fetch applications (admin)" });
  }
});

// ===== СТАРТ СЕРВЕРА =====
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});