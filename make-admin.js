// Usage: node make-admin.js your@email.com
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function run() {
  const email = process.argv[2];

  if (!email) {
    console.log("Please provide an email address.");
    console.log("Usage: node make-admin.js your@email.com");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase() },
      { isAdmin: true },
      { new: true }
    );

    if (!user) {
      console.log(`No account found with email: ${email}`);
      console.log("Make sure you have signed up on the website first with this email.");
      process.exit(1);
    }

    console.log(`Success! ${user.name} (${user.email}) is now an admin.`);
    console.log("You can now log in and visit admin.html to manage products and orders.");
    process.exit(0);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
}

run();
