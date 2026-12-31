import { prisma } from "../db";

type ElementInput = {
  id: string;
  type: string;
  data: Record<string, unknown>;
  createdBy: string;
};

export async function listElements(boardId: string) {
  const rows = await prisma.element.findMany({
    where: { boardId },
    orderBy: { createdAt: "asc" },
  });
  return rows.map((r) => ({
    id: r.id,
    type: r.type,
    ...(r.data as Record<string, unknown>),
  }));
}

export async function addElement(boardId: string, el: ElementInput) {
  return prisma.element.create({
    data: {
      id: el.id,
      boardId,
      type: el.type,
      data: el.data,
      createdBy: el.createdBy,
    },
  });
}