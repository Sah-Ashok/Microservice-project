require("dotenv").config();
const app = require("./app");
app.listen(process.env.PORT, () => {
  console.log(`Auth Service is running on port ${process.env.PORT}`);
});
