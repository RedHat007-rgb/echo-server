"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const ws = new ws_1.WebSocketServer({ port: 3000 });
ws.on("connection", (socket) => {
    console.log("hi there");
    console.log("connection estabilished..... from server side...");
    socket.on("open", () => {
        socket.send("connected to websocket...");
    });
    socket.on("message", (message) => {
        const b = Buffer.from(message);
        console.log(b.toString());
        // console.log(message);
        socket.send(message);
    });
});
//# sourceMappingURL=index.js.map