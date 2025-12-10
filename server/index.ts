// server/index.ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";

import authRoutes from "./routes/auth";
import projectRoutes from "./routes/projects";
import applicationRoutes from "./routes/applications";
import adminRoutes from "./routes/admin";

const app = express();
const PORT = 3000;

// ===== GLOBAL MIDDLEWARES =====
app.use(
  cors({
    origin: true,          // в dev можно true
    credentials: true,     // чтобы куки сессии ходили
  })
);

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,       // в dev false, в проде включишь true + https
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24, // 1 день
    },
  })
);

// ===== ПРОСТЫЕ ТЕСТОВЫЕ РОУТЫ =====
app.get("/", (_req, res) => {
  res.send("Backend is working!");
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

// ===== ПОДКЛЮЧАЕМ МОДУЛЬНЫЕ РОУТЫ =====
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/admin", adminRoutes);

// ===== СТАРТ СЕРВЕРА =====
app.listen(PORT, () => {
  console.log(`🔥 Backend running on port ${PORT}`);
});