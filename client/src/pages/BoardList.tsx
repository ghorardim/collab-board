import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchBoards, createBoard, type Board } from "../api";

export default function BoardList() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchBoards()
      .then(setBoards)
      .catch(() => setError("Could not load boards"))
      .finally(() => setLoading(false));
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    try {
      const board = await createBoard(name);
      setNewName("");
      navigate(`/board/${board.id}`);
    } catch {
      setError("Could not create board");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">
          Collaborative Drawing Board
        </h1>

        <form onSubmit={handleCreate} className="flex gap-2 mb-8">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New board name..."
            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
          >
            Create
          </button>
        </form>

        {loading && <p className="text-slate-500">Loading boards...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && boards.length === 0 && (
          <p className="text-slate-500">
            No boards yet. Create the first one above.
          </p>
        )}

        <ul className="space-y-2">
          {boards.map((b) => (
            <li key={b.id}>
              <button
                onClick={() => navigate(`/board/${b.id}`)}
                className="w-full text-left px-4 py-3 bg-white border border-slate-200 rounded-lg hover:border-blue-400 hover:shadow-sm transition"
              >
                <div className="font-medium text-slate-800">{b.name}</div>
                <div className="text-sm text-slate-400">
                  {b._count?.elements ?? 0} elements
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}