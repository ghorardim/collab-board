import type { Server, Socket } from "socket.io";

type Point = { x: number; y: number };

const boardElements = new Map<string, unknown[]>();

export function registerSocketHandlers(io: Server) {
  io.on("connection", (socket: Socket) => {
    socket.on("join-board", ({ boardId, nickname }) => {
      socket.join(boardId);
      socket.data.nickname = nickname;
      socket.data.boardId = boardId;

      const existing = boardElements.get(boardId) ?? [];
      socket.emit("board-state", existing);

      io.to(boardId).emit("user-joined", { nickname });
    });

    socket.on("element-added", ({ boardId, element }) => {
      const list = boardElements.get(boardId) ?? [];
      list.push(element);
      boardElements.set(boardId, list);

      socket.to(boardId).emit("element-added", element);
    });

    socket.on("disconnect", () => {
      const { boardId, nickname } = socket.data;
      if (boardId) {
        socket.to(boardId).emit("user-left", { nickname });
      }
    });
  });
}