const express = require("express");
const cors = require("cors");
const tipRoutes = require("./routes/tipRoutes");
require("./database/connection");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", tipRoutes);

module.exports = app;