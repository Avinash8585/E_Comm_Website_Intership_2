const express = require("express");
const Product = require("../models/Product");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search, rating = 0, page = 1, limit = 8 } = req.query;
    const query = {};

    if (category && category !== "All") {
      query.category = category;
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }
    if (Number(rating) > 0) {
      query.rating = { $gte: Number(rating) };
    }

    const pageNumber = Number(page);
    const pageSize = Number(limit);
    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);
    return res.json({ products, total, page: pageNumber, pages: Math.ceil(total / pageSize) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
});

router.get("/categories", async (_, res) => {
  try {
    const categories = await Product.distinct("category");
    return res.json(["All", ...categories]);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch categories", error: error.message });
  }
});

router.post("/", protect, admin, async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

router.put("/:id", protect, admin, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

router.delete("/:id", protect, admin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

router.post("/:id/reviews", protect, async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  const alreadyReviewed = product.reviews.find((r) => r.user.toString() === req.user._id.toString());
  if (alreadyReviewed) return res.status(400).json({ message: "Already reviewed" });
  product.reviews.push({ user: req.user._id, name: req.user.name, rating, comment });
  product.numReviews = product.reviews.length;
  product.rating =
    product.reviews.reduce((sum, item) => sum + item.rating, 0) / product.reviews.length;
  await product.save();
  res.status(201).json({ message: "Review added" });
});

module.exports = router;
