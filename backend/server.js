const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const rateLimiter = require("./middleware/rateLimiter");
const imageRoutes = require("./routes/images");
const productRoutes = require("./routes/products");

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

function registerOptionalRoute(path, modulePath) {
  try {
    app.use(path, require(modulePath));
  } catch (error) {
    console.warn(`Skipping ${path}: ${error.message}`);
  }
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the pictures folder statically
const path = require('path');
app.use('/pictures', express.static(path.join(__dirname, '../pictures')));

// Apply a lightweight in-memory limiter to the API surface.
app.use("/api", rateLimiter);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/image", imageRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/products", productRoutes);

// Preserve existing e-commerce routes that may still be used by the frontend.
registerOptionalRoute("/api/auth", "./routes/auth");
registerOptionalRoute("/api/cart", "./routes/cart");
registerOptionalRoute("/api/wishlist", "./routes/wishlist");
registerOptionalRoute("/api/orders", "./routes/orders");
registerOptionalRoute("/api/gemini", "./routes/gemini");

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
  });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  console.error("Server error:", err.message);

  res.status(statusCode).json({
    success: false,
    error: err.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Preferra backend running on http://localhost:${PORT}`);
});
