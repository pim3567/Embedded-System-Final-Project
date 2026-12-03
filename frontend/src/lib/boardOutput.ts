import { socket } from "@/lib/socket";

export type BoardColor = 1 | 2 | 3 | 4;
export type BoardCommandColor = 0 | BoardColor;

export function sendBoardColor(color: BoardCommandColor): void {
  if (!socket.connected) {
    return;
  }
  socket.emit("send_command", { color });
}
