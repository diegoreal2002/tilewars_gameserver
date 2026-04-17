let state = {
  tiles: {}
};

module.exports = {
  getState: () => state,

  updateTile: (tileId, data) => {
    state.tiles[tileId] = {
      ...(state.tiles[tileId] || {}),
      ...data
    };
  }
};