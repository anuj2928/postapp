const express = require("express");
const uploadroute = require("./routes/post.routes")
const app = express();

app.use(express.json())
app.use("/api",uploadroute)

module.exports = app;