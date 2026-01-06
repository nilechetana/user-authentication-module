const express = require("express");
const router = express.Router();
const auth = require("../middleware/authmiddleware");
const {
  getProfile,
  updateProfile
} = require("../controllers/profileController");

// GET user profile
router.get("/profile", auth, getProfile);

// UPDATE user profile
router.put("/profile", auth, updateProfile);

module.exports = router;
