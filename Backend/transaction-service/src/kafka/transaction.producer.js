const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "transaction-service",
  brokers: ["localhost:9092"], 
});

const producer = kafka.producer();
const connectProducer = async () => {
  await producer.connect();
  console.log(" Transaction-service Kafka producer connected");
};

module.exports = {
  producer,
  connectProducer,
};
