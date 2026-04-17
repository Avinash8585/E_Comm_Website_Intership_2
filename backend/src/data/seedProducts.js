const Product = require("../models/Product");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const sampleProducts = [
  {
    title: "Aura Wireless Headphones",
    description: "Premium sound with active noise cancellation and 40-hour battery life.",
    price: 149,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    category: "Audio",
    rating: 4.8,
  },
  {
    title: "Pulse Smartwatch",
    description: "Track workouts, sleep, and notifications with a sleek AMOLED display.",
    price: 199,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
    category: "Wearables",
    rating: 4.6,
  },
  {
    title: "Nebula Mechanical Keyboard",
    description: "Hot-swappable RGB keyboard designed for performance and style.",
    price: 129,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800",
    category: "Accessories",
    rating: 4.7,
  },
  {
    title: "Vertex 4K Monitor",
    description: "27-inch ultra-sharp display for creators, gamers, and professionals.",
    price: 349,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800",
    category: "Displays",
    rating: 4.5,
  },
  {
    title: "Orbit Backpack",
    description: "Water-resistant smart carry backpack with USB charging port.",
    price: 79,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    category: "Lifestyle",
    rating: 4.4,
  },
  {
    title: "Photon Desk Lamp",
    description: "Minimal smart lamp with adjustable brightness and warm color modes.",
    price: 59,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
    category: "Home",
    rating: 4.3,
  },
];

const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(sampleProducts);
    console.log("Seeded starter products");
  }

  const adminExists = await User.findOne({ email: "admin@novacart.com" });
  if (!adminExists) {
    await User.create({
      name: "Admin",
      email: "admin@novacart.com",
      password: await bcrypt.hash("Admin@123", 10),
      role: "admin",
    });
    console.log("Seeded admin user (admin@novacart.com / Admin@123)");
  }
};

module.exports = seedProducts;
