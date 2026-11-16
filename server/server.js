import express from "express";
import http from "node:http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const PORT = process.env.PORT || 3000;

io.on("connection", (socket) => {
  io.emit("users", io.engine.clientsCount);

  socket.on("draw", (line) => {
    socket.broadcast.emit("draw", line);
  });

  socket.on("stamp", (stamp) => {
    socket.broadcast.emit("stamp", stamp);
  });

  socket.on("clear", () => {
    io.emit("clear");
  });

  socket.on("getUsers", () => {
    socket.emit("users", io.engine.clientsCount);
  });

  socket.on("disconnect", () => {
    io.emit("users", io.engine.clientsCount);
  });
});

server.listen(PORT, () => {
  console.log(`Socket server running on http://localhost:${PORT}`);
});
