import { io } from "socket.io-client";

const socket = io("http://localhost:5000", {
  transports: ["websocket"], // Force WebSocket to prevent polling issues
  reconnectionAttempts: 3, // Retry connection 3 times if disconnected
});

export default socket;
