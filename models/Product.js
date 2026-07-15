const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: "AS Collection" },
    sku: { type: String, required: true, unique: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number, default: null }, // original price, for sale tag
    category: { type: String, required: true }, // e.g. "Sneakers", "Hoodies", "Accessories"
    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    image: { type: String, required: true },
    stock: { type: Number, default: 50 },
    isNew: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
