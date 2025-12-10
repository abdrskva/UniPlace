import express from "express";
import { db } from "../db";
import { applications, projects } from "../schema";
import { eq } from "drizzle-orm";

const router = express.Router();

router.post("/:projectId", async (req, res) => {
  const projectId = Number(req.params.projectId);
  const { studentName } = req.body;

  const [p] = await db
    .select()
    .from(projects)
    .where(eq(projects.id, projectId));

  if (!p) return res.status(404).json({ error: "Project not found" });

  await db
    .update(projects)
    .set({ spotsTaken: p.spotsTaken + 1 })
    .where(eq(projects.id, projectId));

  const [app] = await db
    .insert(applications)
    .values({
      projectId,
      studentName,
      status: "pending",
    })
    .returning();

  res.json(app);
});

export default router;