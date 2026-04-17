const express = require("express");
const http = require("http");
const { initSockets } = require("./sockets");

const app = express();
const server = http.createServer(app);

initSockets(server);

module.exports = server;