// server/routes/auth.ts
import express from "express";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

import { db } from "../db";
import { users } from "../schema";

const router = express.Router();

// тип для юзера в сессии
type SessionUser = {
  id: number;
  email: string;
  role: string;
};

function setSessionUser(req: express.Request, user: any) {
  (req.session as any).user = {
    id: user.id,
    email: user.email,
    role: user.role,
  } as SessionUser;
}

// ===== БАЗОВАЯ РЕГИСТРАЦИЯ (через role в body) =====
router.post("/register", async (req, res) => {
  console.log("REGISTER BODY:", req.body);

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

    // если пользователь уже есть — считаем это успехом (как login)
    const [existing] = await db.select().from(users).where(eq(users.email, email));
    if (existing) {
      console.log("REGISTER: user already exists, returning existing user");
      setSessionUser(req, existing);
      return res.status(200).json({
        id: existing.id,
        email: existing.email,
        fullName: existing.fullName,
        role: existing.role,
        existed: true,
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const allowedRoles = ["student", "teacher", "admin"] as const;
    const rawRole =
      typeof role === "string" ? role.toLowerCase().trim() : "student";

    const finalRole = allowedRoles.includes(rawRole as any)
      ? (rawRole as (typeof allowedRoles)[number])
      : "student";

    const [inserted] = await db
      .insert(users)
      .values({
        email,
        passwordHash,
        fullName,
        role: finalRole,
      })
      .returning();

    setSessionUser(req, inserted);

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

// ===== ВСПОМОГАТЕЛЬНАЯ РЕГИСТРАЦИЯ С ФИКСИРОВАННОЙ РОЛЬЮ =====
async function registerWithRole(
  req: express.Request,
  res: express.Response,
  fixedRole: "student" | "teacher" | "admin"
) {
  try {
    const { email, password, fullName } = req.body as {
      email: string;
      password: string;
      fullName: string;
    };

    console.log(`REGISTER (${fixedRole}) BODY:`, req.body);

    if (!email || !password || !fullName) {
      return res
        .status(400)
        .json({ error: "email, password, fullName required" });
    }

    // если пользователь уже есть — возвращаем его как успех
    const [existing] = await db.select().from(users).where(eq(users.email, email));
    if (existing) {
      console.log(`REGISTER/${fixedRole}: user already exists, returning existing user`);
      setSessionUser(req, existing);
      return res.status(200).json({
        id: existing.id,
        email: existing.email,
        fullName: existing.fullName,
        role: existing.role,
        existed: true,
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [inserted] = await db
      .insert(users)
      .values({
        email,
        passwordHash,
        fullName,
        role: fixedRole,
      })
      .returning();

    setSessionUser(req, inserted);

    res.status(201).json({
      id: inserted.id,
      email: inserted.email,
      fullName: inserted.fullName,
      role: inserted.role,
    });
  } catch (err) {
    console.error(`POST /api/auth/register/${fixedRole} error:`, err);
    res.status(500).json({ error: "Failed to register" });
  }
}

// отдельные маршруты по ролям, на которые смотрит фронт
router.post("/register/student", (req, res) => registerWithRole(req, res, "student"));
router.post("/register/teacher", (req, res) => registerWithRole(req, res, "teacher"));
router.post("/register/admin", (req, res) => registerWithRole(req, res, "admin"));

// ===== LOGIN =====
router.post("/login", async (req, res) => {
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

    setSessionUser(req, user);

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

// ===== ME / LOGOUT =====
router.get("/me", (req, res) => {
  const user = (req.session as any)?.user ?? null;
  res.json({ user });
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});

export default router;