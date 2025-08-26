import WebSocket, { WebSocketServer } from "ws";

const ws = new WebSocketServer({ port: 3000 });

ws.on("connection", (socket) => {
  console.log("hi there");
  console.log("connection estabilished..... from server side...");
  socket.on("open", () => {
    socket.send("connected to websocket...");
  });

  socket.on("message", (message: Buffer) => {
    const b = Buffer.from(message);
    console.log(b.toString());
    // console.log(message);
    socket.send(message);
  });
});
