import { useParams, useNavigate } from "react-router-dom";

export default function BoardPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="px-6 py-3 bg-white border-b border-slate-200 flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          ← Boards
        </button>
        <span className="text-sm text-slate-400">Board {id}</span>
      </header>
      <main className="flex-1 flex items-center justify-center text-slate-400">
        Canvas coming in M2
      </main>
    </div>
  );
}