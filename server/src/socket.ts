import type { Server, Socket } from "socket.io";
import { listElements, addElement } from "./db/elements";
import type { Prisma } from "./generated/prisma/client";

export function registerSocketHandlers(io: Server) {
  io.on("connection", (socket: Socket) => {
    socket.on("join-board", async ({ boardId, nickname }) => {
      socket.join(boardId);
      socket.data.nickname = nickname;
      socket.data.boardId = boardId;

      try {
        const existing = await listElements(boardId);
        socket.emit("board-state", existing);
      } catch (err) {
        console.error("Failed to load board state:", err);
        socket.emit("board-state", []);
      }

      io.to(boardId).emit("user-joined", { nickname });
    });

    socket.on("element-added", async ({ boardId, element }) => {
      try {
        await addElement(boardId, {
            id: element.id,
            type: element.type,
            data: {
                x: element.x,
                y: element.y,
                width: element.width,
                height: element.height,
                color: element.color,
            } as Prisma.InputJsonValue,
            createdBy: socket.data.nickname ?? "unknown",
        });

        socket.to(boardId).emit("element-added", element);
      } catch (err) {
        console.error("Failed to save element:", err);
      }
    });

    socket.on("disconnect", () => {
      const { boardId, nickname } = socket.data;
      if (boardId) {
        socket.to(boardId).emit("user-left", { nickname });
      }
    });
  });
}