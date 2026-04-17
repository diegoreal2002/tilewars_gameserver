const axios = require("axios");

module.exports = {
  createBid: async ({ tileId, amount, userId, token }) => {
    return axios.post(
      "http://100.53.81.56:1337/api/bids",
      {
        data: {
          bid_idtile: tileId,
          bid_value: amount,
          bid_iduser: userId
        }
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }
};