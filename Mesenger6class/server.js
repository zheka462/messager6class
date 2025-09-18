const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Роздаємо статичні файли (index.html)
app.use(express.static(__dirname));

// Коли підключається новий користувач
io.on("connection", (socket) => {
  console.log("Новий учень підключився");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg); // надсилаємо всім
  });

  socket.on("disconnect", () => {
    console.log("Учень відключився");
  });
});

// Використовуємо порт від Render або 3000 локально
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log("Сервер запущений на порті " + PORT);
});
