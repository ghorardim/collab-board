import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Canvas from "../components/Canvas";
import { socket } from "../socket";

export default function BoardPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");

  useEffect(() => {
    if (!id) return;

    // nickname সেট করুন (sessionStorage থেকে নিন অথবা র‍্যান্ডম তৈরি করুন)
    const stored = sessionStorage.getItem("nickname");
    const name = stored ?? `User-${Math.floor(Math.random() * 1000)}`;
    sessionStorage.setItem("nickname", name);
    setNickname(name);

    socket.connect();
    socket.emit("join-board", { boardId: id, nickname: name });

    return () => {
      socket.emit("leave-board");
      socket.disconnect();
    };
  }, [id]);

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
        <span className="text-sm text-slate-500 ml-auto">{nickname}</span>
      </header>

      <div className="flex-1 flex min-h-0">
        <aside className="w-14 bg-white border-r border-slate-200 shrink-0" />
        <Canvas boardId={id!} />
      </div>
    </div>
  );
}