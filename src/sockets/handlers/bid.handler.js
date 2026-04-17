const boardState = require("../../state/board.state");
const strapiService = require("../../services/strapi.service");

module.exports = async (io, socket, data) => {
  try {
    console.log("Incoming bid:", data);

    const { tileId, amount, userId, token } = data;

    // 🔥 llamada real a Strapi
    const response = await strapiService.createBid({
      tileId,
      amount,
      userId,
      token
    });

    console.log("Strapi response:", response.data);

    // actualizar estado
    boardState.updateTile(tileId, {
      owner: userId,
      price: amount,
    });

    // emitir evento
    io.emit("tile_updated", {
      tileId,
      owner: userId,
      price: amount,
    });

  } catch (error) {
    console.error("Bid error:", error.response?.data || error.message);

    socket.emit("error_bid", {
      message: "Invalid bid",
    });
  }
};