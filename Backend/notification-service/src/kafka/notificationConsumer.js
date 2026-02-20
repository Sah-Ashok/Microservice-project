import { kafka } from "./kafkaClient.js";
import { addNotification } from "../services/notification.service.js";

const consumer = kafka.consumer({ groupId: "notification-group" });

export const startNotificationConsumer = async () => {
  await consumer.connect();
  await consumer.subscribe({
    topic: "zeno.notifications",
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const event = JSON.parse(message.value.toString());

      const { userId, type, message: text } = event;

      await addNotification({
        userId,
        type,
        message: text,
      });

      console.log("Notification saved:", event);
    },
  });
};
