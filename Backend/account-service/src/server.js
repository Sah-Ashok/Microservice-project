require("dotenv").config();
const app = require("./app");

app.listen(process.env.PORT, () => {
  console.log(`Account Service is running on port ${process.env.PORT}`);
}); 

