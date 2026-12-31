import { useParams, useNavigate } from "react-router-dom";
import Canvas from "../components/Canvas";

export default function BoardPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col bg-slate-100">
      <header className="px-4 py-2 bg-white border-b border-slate-200 flex items-center gap-4 shrink-0">
        <button
          onClick={() => navigate("/")}
          className="text-sm text-slate-600 hover:text-slate-900"
        >
          ← Boards
        </button>
        <span className="text-sm text-slate-400">Board {id}</span>
      </header>

      <div className="flex-1 flex min-h-0">
        <aside className="w-14 bg-white border-r border-slate-200 shrink-0" />
        <Canvas />
      </div>
    </div>
  );
}