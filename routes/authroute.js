const express = require("express");
const {
  loginWithGoogle,
  googleAuthCallback,
  refreshAccessToken,
  logout,
  getSessionUser,
} = require("../controllers/authcontroller2");

const router = express.Router();

router.get("/google", loginWithGoogle);
router.get("/callback", googleAuthCallback);
router.get("/refresh", refreshAccessToken);
router.get("/logout", logout);
router.get("/user", getSessionUser);

module.exports = router;
