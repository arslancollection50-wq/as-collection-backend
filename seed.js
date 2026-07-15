require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Blush Rose Frock",
    sku: "ASC-FRK-001",
    description: "A-line frock in soft lawn fabric with delicate floral embroidery on the neckline. Perfect for everyday wear.",
    price: 3200,
    compareAtPrice: 1200,
    category: "Frocks",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blush Pink", "Mint Green"],
    image: "images/products/images(5).jpg",
    isNew: true,
    isFeatured: true,
  },
  {
    name: "Ivory Chikankari Frock",
    sku: "ASC-FRK-002",
    description: "Hand chikankari embroidery on premium cotton, finished with a delicate lace hem.",
    price: 4800,
    category: "Frocks",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Peach"],
    image: "images/products/frock-2.svg",
    isFeatured: true,
  },
  {
    name: "Printed Casual Frock",
    sku: "ASC-FRK-003",
    description: "Everyday printed lawn frock with side pockets and a comfortable relaxed fit.",
    price: 3200,
    compareAtPrice: 3800,
    category: "Frocks",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Mustard", "Wine"],
    image: "images/products/frock-3.svg",
  },
  {
    name: "Wine Velvet Maxi",
    sku: "ASC-MAX-001",
    description: "Floor-length velvet maxi with full sleeves and a fitted waist — statement piece for winter events.",
    price: 5800,
    category: "Maxis",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Wine", "Emerald"],
    image: "images/products/maxi-1.svg",
    isNew: true,
    isFeatured: true,
  },
  {
    name: "Golden Thread Maxi",
    sku: "ASC-MAX-002",
    description: "Flowy georgette maxi dress with gold thread embroidery along the border. Perfect for mehndi and small gatherings.",
    price: 6000,
    compareAtPrice: 7000,
    category: "Maxis",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Gold", "Maroon"],
    image: "images/products/maxi-2.svg",
    isFeatured: true,
  },
  {
    name: "Floral Chiffon Maxi",
    sku: "ASC-MAX-003",
    description: "Lightweight chiffon maxi with an all-over floral print and flared silhouette, lined for comfort.",
    price: 4600,
    category: "Maxis",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blush Pink", "Sky Blue"],
    image: "images/products/maxi-3.svg",
    isNew: true,
  },
  {
    name: "Classic Nida Abaya",
    sku: "ASC-ABY-001",
    description: "Everyday abaya in premium nida fabric with a clean, minimal silhouette and side pockets.",
    price: 4200,
    category: "Abayas",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Navy"],
    image: "images/products/abaya-1.svg",
    isFeatured: true,
  },
  {
    name: "Embellished Kaftan Abaya",
    sku: "ASC-ABY-002",
    description: "Kaftan-style abaya with hand embellished cuffs and a matching inner belt.",
    price: 5500,
    compareAtPrice: 6200,
    category: "Abayas",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Dusty Rose"],
    image: "images/products/abaya-2.svg",
    isNew: true,
  },
  {
    name: "Everyday Button-Down Abaya",
    sku: "ASC-ABY-003",
    description: "Practical front-open abaya with button closures, ideal for daily use and layering.",
    price: 3900,
    category: "Abayas",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Charcoal"],
    image: "images/products/abaya-3.svg",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB. Seeding products...");

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log(`Seeded ${products.length} products successfully.`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err.message);
    process.exit(1);
  }
}

seed();
