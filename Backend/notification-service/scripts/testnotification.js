import { addNotification } from "../src/services/notification.service.js";

await addNotification({
  userId: 1,
  type: "credit",
  message: "₹5,000 credited to your wallet",
});

console.log("Test notification added");
process.exit();
