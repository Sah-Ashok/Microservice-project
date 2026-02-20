const  express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const {transfer, history} = require("../controllers/transaction.controller");


router.post("/transfer",authMiddleware,transfer);
router.get("/history", authMiddleware, history);
module.exports = router;