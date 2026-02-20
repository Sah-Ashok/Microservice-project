const express = require("express");
const router = express.Router();
const { createNewAccount , getMyAccountController , getAll} = require("../controllers/account.controller");
const authMiddleware = require("../middlewares/auth.middleware");
router.post("/",createNewAccount);

router.get("/me",authMiddleware,getMyAccountController);

router.get("/AllUsers",authMiddleware,getAll);
// router.put("/:id",authMiddleware,updateAccount);
module.exports = router;