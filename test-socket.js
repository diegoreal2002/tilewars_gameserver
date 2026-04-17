// test-socket.js
const { io } = require("socket.io-client");

const socket = io("http://localhost:3001");

socket.on("connect", () => {
  console.log("Connected!");

  socket.emit("bid_tile", {
    tileId: 'bzv2zncdq3vsqfd1uwc8tkey',
    amount: 300,
    userId: 'snnoe10hlkvj9tkv8chk06qt',
    token: '550f6fc4cb13ea312516196fbb15e69954088766fcd05108febccfa6cf8376b9f49c15276fb37e5e7bb0e917647dc61b885da358432ef9bcd523e74d79b92441b3e721cd7700c4e5f93d8ba6078ce71c2eab0bb77da76f6c665c6a031fb284a34d648953dcfe1005cef1a4f224b34b1acbb4ab925f1804639a4ee92bdec2c3de'
  });
});

socket.on("tile_updated", (data) => {
  console.log("Tile updated:", data);
});

socket.on("error_bid", (err) => {
  console.log("Error:", err);
});