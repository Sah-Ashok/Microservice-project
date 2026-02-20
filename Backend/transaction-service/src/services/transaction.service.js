const db = require("../config/db");

const transferFunds = async (senderUserId, receiverEmail, amount, remarks) => {
  let connection;

  try {
    amount = Number(amount);
    if (isNaN(amount) || amount <= 0) {
      throw new Error("Invalid transfer amount");
    }

    connection = await db.getConnection();
    await connection.beginTransaction();

    const [senderRow] = await connection.query(
      "SELECT id, balance, status FROM accounts WHERE id = ? FOR UPDATE",
      [senderUserId]
    );

    if (!senderRow.length) {
      throw new Error("Sender account not found");
    }

    if (senderRow[0].status !== "ACTIVE") {
      throw new Error("Sender account is not active");
    }

    if (senderRow[0].balance < amount) {
      throw new Error("Insufficient funds");
    }

    const [receiverRow] = await connection.query(
      "SELECT id, balance, status FROM accounts WHERE email = ? FOR UPDATE",
      [receiverEmail]
    );

    if (!receiverRow.length) {
      throw new Error("Receiver account not found");
    }

    if (receiverRow[0].status !== "ACTIVE") {
      throw new Error("Receiver account is not active");
    }

    if (receiverRow[0].id === senderRow[0].id) {
      throw new Error("Cannot transfer to the same account");
    }

    await connection.query(
      "UPDATE accounts SET balance = balance - ? WHERE id = ?",
      [amount, senderRow[0].id]
    );

    await connection.query(
      "UPDATE accounts SET balance = balance + ? WHERE id = ?",
      [amount, receiverRow[0].id]
    );

    await connection.query(
      `INSERT INTO transactions 
       (from_account_id, to_account_id, amount, remarks , status)
       VALUES (?, ?, ?, ?,?)`,
      [senderRow[0].id, receiverRow[0].id, amount, remarks || null , "Success"]
    );

    await connection.commit();
  } catch (error) {
    if (connection) await connection.rollback();
    throw error;
  } finally {
    if (connection) connection.release();
  }
};


const getTransactionHistory = async (userId) => {
  const [rows] = await db.query(
    `
    SELECT
      t.id,
      t.amount,
      t.remarks,
      t.status,
      t.created_at,
      sender.email AS sender_email,
      receiver.email AS receiver_email,
      t.from_account_id
    FROM transactions t
    JOIN accounts sender ON t.from_account_id = sender.id
    JOIN accounts receiver ON t.to_account_id = receiver.id
    WHERE t.from_account_id = ? OR t.to_account_id = ?
    ORDER BY t.created_at DESC
    `,
    [userId, userId]
  );

  return rows.map((tx) => ({
    id: tx.id,
    amount: tx.amount,
    remarks: tx.remarks,
    status: tx.status,
    date: tx.created_at,
    type: tx.from_account_id === userId ? "DEBIT" : "CREDIT",
    counterparty:
      tx.from_account_id === userId
        ? tx.receiver_email
        : tx.sender_email,
  }));
};


module.exports = { transferFunds  , getTransactionHistory};
