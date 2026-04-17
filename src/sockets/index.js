const { Server } = require("socket.io");
const connectionHandler = require("./handlers/connection");

function initSockets(server) {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    connectionHandler(io, socket);
  });
}

module.exports = { initSockets };