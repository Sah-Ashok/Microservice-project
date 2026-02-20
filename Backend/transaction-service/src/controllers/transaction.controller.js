const {
  transferFunds,
  getTransactionHistory,
} = require("../services/transaction.service");

const { producer } = require("../kafka/transaction.producer");

const transfer = async (req, res) => {
  try {
    const { receiverEmail, amount, remarks } = req.body;
    const transferAmount = Number(amount);

    if (!receiverEmail || isNaN(transferAmount) || transferAmount <= 0) {
      return res.status(400).json({
        message: "Receiver email and valid amount are required",
      });
    }

    const transaction = await transferFunds(
      req.user.id,
      receiverEmail,
      transferAmount,
      remarks,
    );

    const event = {
      type: "TRANSFER",
      senderId: req.user.id,
      receiverEmail,
      amount: transferAmount,
      remarks,
      timesStamp: new Date().toISOString(),
    };

    producer.send({
      topic: "transaction_events",
      messages: [
        {
          key: String(req.user.id),
          value: JSON.stringify(event),
        },
      ],
    }).catch(err =>{
      console.error("Failed to send event to Kafka", err);
    });




    res.status(200).json({ message: "Transfer successful" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const history = async (req, res) => {
  try {
    const transactions = await getTransactionHistory(req.user.id);
    res.status(200).json({ transactions });
  } catch (error) {
    res
      .status(500)
      .json({
        message: "Failed to fetch transaction history",
        error: error.message,
      });
  }
};
module.exports = { transfer, history };
