const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const foodRoutes = require("./routes/foodRoutes");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/food", foodRoutes);

app.use("/api/auth", authRoutes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log("User connected");
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});