const mongoose = require("mongoose");
const dotenv = require("dotenv");

const User = require("./models/User");
const Test = require("./models/Test");

dotenv.config();

mongoose
  .connect(process.env.MONGODB_URI)
  .then(async () => {
    await User.deleteMany({});
    await Test.deleteMany({});

    console.log("✅ ALL users and tests deleted");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
