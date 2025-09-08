const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/connnectDB");
const router = require("./routes/index");
const cookiesParser = require("cookie-parser");
const {app, server} = require("./socket/index");

// const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookiesParser());
app.use(express.json());
app.use("/api", router);

const PORT = process.env.PORT || 8000;

app.get("/", (request, response) => {
  response.json({
    message: "Project running successfully",
  });
});

// api endpoints
app.use(express.json());

// for databae connection
app.use(async (req, res, next) => {
  if (!mongoose.connection.readyState) {
    await connectDB();
  }
  req.db = mongoose.connection;
  next();
});

server.listen(PORT, () => {
  console.log("Server running at ", PORT);
});

// connectDB().then(() => {
//   server.listen(PORT, () => {
//     console.log("Server running at ", PORT);
//   });
// });
