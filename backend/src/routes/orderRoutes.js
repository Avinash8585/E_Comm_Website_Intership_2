const express = require("express");
const Order = require("../models/Order");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

router.get("/mine", protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

router.get("/", protect, admin, async (_, res) => {
  const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;
