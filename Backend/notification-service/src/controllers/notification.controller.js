import {
  markAsRead,
  getNotifications,
  deleteNotification,
} from "../services/notification.service.js";

export const markReadController = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  await markAsRead(userId, id);
  res.status(200).json({ message: "Notification marked as read" });
};

export const deleteNotificationController = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  await deleteNotification(userId, id);
  res.status(200).json({ message: "Notification deleted" });
};
export const getNotificationsController = async (req, res) => {
  try {
    const userId = req.user.id;
    const notifications = await getNotifications(userId);
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
};
