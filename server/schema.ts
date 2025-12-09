// server/schema.ts
import {
  pgTable,
  serial,
  integer,
  text,
  varchar,
  timestamp,
} from "drizzle-orm/pg-core";

// ==== USERS ====
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).notNull().default("student"), // 'student' | 'teacher' | 'admin'
  createdAt: timestamp("created_at", { mode: "string" })
    .notNull()
    .defaultNow(),
});

// ==== PROJECTS ====
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull().default(""),
  group: varchar("group", { length: 100 }).notNull().default(""),
  spotsTotal: integer("spots_total").notNull().default(0),
  spotsTaken: integer("spots_taken").notNull().default(0),
  deadline: varchar("deadline", { length: 100 }).notNull().default(""),
  createdAt: timestamp("created_at", { mode: "string" })
    .notNull()
    .defaultNow(),
});

// ==== APPLICATIONS ====
export const applications = pgTable("applications", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull(),
  studentName: varchar("student_name", { length: 255 })
    .notNull()
    .default("Student"),
  status: varchar("status", { length: 20 })
    .notNull()
    .default("pending"),
  createdAt: timestamp("created_at", { mode: "string" })
    .notNull()
    .defaultNow(),
});