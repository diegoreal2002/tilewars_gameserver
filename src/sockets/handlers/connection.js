const handleBid = require("./bid.handler");
const boardState = require("../../state/board.state");

module.exports = (io, socket) => {
  console.log("User connected:", socket.id);

  // enviar estado inicial
  socket.emit("init_board", boardState.getState());

  // eventos
  socket.on("bid_tile", (data) => handleBid(io, socket, data));

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
};