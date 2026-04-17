const express = require("express");
const { protect } = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

router.get("/", protect, async (req, res) => {
  const user = await User.findById(req.user._id).populate("cart.product");
  return res.json(user?.cart || []);
});

router.post("/add", protect, async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const user = await User.findById(req.user._id);
  const existing = user.cart.find((item) => item.product.toString() === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    user.cart.push({ product: productId, quantity });
  }

  await user.save();
  const updated = await User.findById(req.user._id).populate("cart.product");
  return res.status(201).json(updated.cart);
});

router.patch("/:productId", protect, async (req, res) => {
  const { quantity } = req.body;
  const user = await User.findById(req.user._id);
  const item = user.cart.find((cartItem) => cartItem.product.toString() === req.params.productId);

  if (!item) return res.status(404).json({ message: "Item not found" });
  item.quantity = Math.max(1, quantity);
  await user.save();
  const updated = await User.findById(req.user._id).populate("cart.product");
  return res.json(updated.cart);
});

router.delete("/:productId", protect, async (req, res) => {
  const user = await User.findById(req.user._id);
  user.cart = user.cart.filter((item) => item.product.toString() !== req.params.productId);
  await user.save();
  const updated = await User.findById(req.user._id).populate("cart.product");
  return res.json(updated.cart);
});

module.exports = router;
