const express = require("express");
const Board = require("firmata");
const http = require("http");
const { Server } = require("socket.io");

const port = 3000;
const app = express();
const server = http.createServer(app);
const io = new Server(server);

Board.requestPort(function (err, port) {
  if (err) {
    console.log(err);
    return;
  }

  const board = new Board(port.comName);

  board.on("ready", function () {
    board.pinMode(9, board.MODES.OUTPUT);

    io.on("connection", function (socket) {
      socket.on("turnOn", function () {
        board.digitalWrite(9, board.HIGH);
      });

      socket.on("turnOff", function () {
        board.digitalWrite(9, board.LOW);
      });
    });
  });
});

app.get("/", (_, res) => {
  res.sendFile(__dirname + "/index.html");
});

server.listen(port, () => {
  console.log("Server listen on port " + port);
});
