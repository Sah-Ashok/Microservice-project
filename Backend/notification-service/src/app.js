import express from "express";
import notificationsRoutes from "./routes/notification.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors"

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true, 
}));
app.use("/api", notificationsRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "Notification Service is running" });
});



export default app;
