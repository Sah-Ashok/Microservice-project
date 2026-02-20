import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import {
  getNotificationsController,
  markReadController,
  deleteNotificationController,
} from "../controllers/notification.controller.js";


const router = express.Router();

router.get("/notifications", authMiddleware,getNotificationsController);
router.post("/notifications/read/:id",authMiddleware, markReadController);
router.delete("/notifications/:id",authMiddleware, deleteNotificationController);

export default router;