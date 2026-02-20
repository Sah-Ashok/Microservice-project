import redisClient from "../redis/redisClient.js";
import { v4 as uuid } from "uuid";

export const addNotification = async ({ userId, type, message }) => {
  const notification = {
    id: uuid(),
    type,
    message,
    timestamp: new Date().toISOString(),
    read: false,
  };

  await redisClient.lPush(
    `notifications:${userId}`,
    JSON.stringify(notification)
  );

  return notification;
};

export const getNotifications = async (userId) => {
  const data = await redisClient.lRange(
    `notifications:${userId}`,
    0,
    49
  );

  return data.map((item) => JSON.parse(item));
};

export const markAsRead = async (userId, notificationId) => {
  const key = `notifications:${userId}`;
  const notifications = await redisClient.lRange(key, 0, -1);

  const updated = notifications.map((raw) => {
    const n = JSON.parse(raw);
    if (n.id === notificationId) n.read = true;
    return JSON.stringify(n);
  });

  await redisClient.del(key);
  if (updated.length) {
    await redisClient.rPush(key, updated);
  }
};

export const deleteNotification = async (userId, notificationId) => {
  const key = `notifications:${userId}`;
  const items = await redisClient.lRange(key, 0, -1);

  const filtered = items.filter((raw) => {
    const n = JSON.parse(raw);
    return n.id !== notificationId;
  });

  await redisClient.del(key);
  if (filtered.length) {
    await redisClient.rPush(key, filtered);
  }
};
