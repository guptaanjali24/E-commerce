import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// routes import
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import orderProductRoutes from "./routes/orderProductRoutes.js";
import salesOrderRoutes from "./routes/salesOrderRoutes.js";
import ratingRoutes from "./routes/ratingRoutes.js";
import tagRoutes from "./routes/tagRoutes.js";
import productTagRoutes, { route } from "./routes/productTagRoutes.js";
import productStatusRoutes from "./routes/productStatusRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import roleRoutes from "./routes/roleRoutes.js";
import userRoleRoutes from "./routes/userRoleRoutes.js";
import couponRoutes from "./routes/couponRoutes.js";
import discountRoutes from "./routes/discountRoutes.js";
import addressRoutes from "./routes/addressRoutes.js";
import cartItemsRoutes from "./routes/cartItemsRoutes.js";

dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// default route
app.get("/", (req, res) => {
  res.send("E-Commerce API is running 🚀");
});

// routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/cart-items", cartItemsRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderProductRoutes);
app.use("/api/sales-orders", salesOrderRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/product-tags", productTagRoutes);
app.use("/api/product-status", productStatusRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/user-roles", userRoleRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/discounts", discountRoutes);
app.use("/api/address", addressRoutes);

export default router;
