const express = require("express");
const { login , logout } = require("../controllers/auth.controller");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
router.post("/login", login);

router.get("/me", authMiddleware, (req, res) => {
  res.json({
    message: "Authenticated",
    user: req.user,
  });
});

router.post("/logout", logout);

module.exports = router;
