const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export type Board = {
  id: string;
  name: string;
  createdAt: string;
  _count?: { elements: number };
};

export async function fetchBoards(): Promise<Board[]> {
  const res = await fetch(`${API_URL}/boards`);
  if (!res.ok) throw new Error("Failed to load boards");
  return res.json();
}

export async function createBoard(name: string): Promise<Board> {
  const res = await fetch(`${API_URL}/boards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) throw new Error("Failed to create board");
  return res.json();
}