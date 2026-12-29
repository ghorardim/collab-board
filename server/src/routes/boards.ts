import { Router } from "express";
import { prisma } from "../db";

const router = Router();

router.get("/", async (_req, res) => {
  const boards = await prisma.board.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { elements: true } } },
  });
  res.json(boards);
});

router.post("/", async (req, res) => {
  const name = (req.body?.name ?? "").trim();
  if (!name) {
    return res.status(400).json({ error: "Board name is required" });
  }
  const board = await prisma.board.create({ data: { name } });
  res.status(201).json(board);
});

router.get("/:id", async (req, res) => {
  const board = await prisma.board.findUnique({
    where: { id: req.params.id },
    include: { elements: { orderBy: { createdAt: "asc" } } },
  });
  if (!board) {
    return res.status(404).json({ error: "Board not found" });
  }
  res.json(board);
});

export default router;