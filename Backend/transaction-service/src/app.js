const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const transactionRoutes = require("./routes/transaction.routes");

const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))
app.use(cookieParser());
app.use("/api/transactions", transactionRoutes);

module.exports = app;