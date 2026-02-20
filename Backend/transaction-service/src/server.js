require("dotenv").config();
const { connectProducer } = require("./kafka/transaction.producer");
const {producer} = require("./kafka/transaction.producer");

const app = require("./app");
const PORT = process.env.PORT ;

const startServer = async()=>{
  await connectProducer();
  app.listen(PORT, () => {
  console.log(`Transaction Service is running on port ${PORT}`);
});
  
}

startServer();