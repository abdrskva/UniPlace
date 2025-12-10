import express from "express";
import { db } from "../db";
import { projects } from "../schema";
import { eq } from "drizzle-orm";

const router = express.Router();

router.get("/", async (_, res) => {
  const data = await db.select().from(projects);
  res.json(data);
});

router.post("/", async (req, res) => {
  const { title, description, group, spotsTotal, deadline } = req.body;

  const [p] = await db
    .insert(projects)
    .values({
      title,
      description,
      group,
      spotsTotal,
      deadline,
    })
    .returning();

  res.json(p);
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);

  const [updated] = await db
    .update(projects)
    .set(req.body)
    .where(eq(projects.id, id))
    .returning();

  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await db.delete(projects).where(eq(projects.id, Number(req.params.id)));
  res.json({ ok: true });
});

export default router;