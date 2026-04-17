const express = require("express");
const Stripe = require("stripe");
const { protect } = require("../middleware/auth");
const User = require("../models/User");
const Order = require("../models/Order");

const router = express.Router();

const getStripe = () => {
  const secret = process.env.STRIPE_SECRET_KEY;
  return secret ? new Stripe(secret) : null;
};

router.post("/create-intent", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("cart.product");
    const amount = user.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const tax = Number((amount * 0.1).toFixed(2));
    const shipping = amount > 200 ? 0 : 9;
    const total = amount + tax + shipping;
    const order = await Order.create({
      user: req.user._id,
      orderItems: user.cart.map((item) => ({
        product: item.product._id,
        title: item.product.title,
        image: item.product.image,
        price: item.product.price,
        quantity: item.quantity,
      })),
      shippingAddress: req.body.shippingAddress || {},
      itemsPrice: amount,
      taxPrice: tax,
      shippingPrice: shipping,
      totalPrice: total,
      isPaid: false,
    });

    const stripe = getStripe();
    if (!stripe) {
      user.cart = [];
      await user.save();
      return res.json({
        mode: "demo",
        message: "Stripe key is not configured. Demo checkout completed.",
        amount: total,
        orderId: order._id,
      });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100),
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });

    user.cart = [];
    await user.save();
    return res.json({ clientSecret: paymentIntent.client_secret, amount: total, orderId: order._id });
  } catch (error) {
    return res.status(500).json({ message: "Checkout failed", error: error.message });
  }
});

module.exports = router;
