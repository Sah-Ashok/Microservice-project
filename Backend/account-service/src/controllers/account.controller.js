const {
  createAccount,
  getMyAccount,
  getAllAccounts,
} = require("../services/account.service");

const createNewAccount = async (req, res) => {
  try {
    const { name, country, email, profession, phone } = req.body;

    if (!name || !country || !email || !profession || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const accountId = await createAccount({
      name,
      country,
      email,
      profession,
      phone,
    });

    res
      .status(201)
      .json({
        message: "Account created sucessfully",
        accountId,
        status: "PENDING",
      });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getMyAccountController = async (req, res) => {
  try {
    const userId = req.user.id;

    const account = await getMyAccount(userId);

    res.status(200).json({
      account,
    });
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

const getAll = async (req, res) => {
  try {
    const accounts = await getAllAccounts();
    res.status(200).json({ accounts });
  } catch (error) {
    res.status(500).json({ message: error.message } );
  }
};

module.exports = { createNewAccount, getMyAccountController, getAll };
