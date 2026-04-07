const express = require("express");
const { Server } = require("socket.io");

const io = new Server({ cors: true });
const app = express();
app.use(express.json());

const emailToSocketMapping = new Map();

io.on("connection", (socket) => {
  console.log("New Connection");
  socket.on("join-room", (data) => {
    const { roomId, emailId } = data;
    console.log("User", emailId, "Joinend Room", roomId);
    emailToSocketMapping.set(emailId, socket.id);
    socket.join(roomId);
    socket.emit("joined-room", { roomId });
    socket.broadcast.to(roomId).emit("user-joined", { emailId });
  });
});

app.listen(8000, () => console.log("Server is listingo on port 3000"));
io.listen(8001);
