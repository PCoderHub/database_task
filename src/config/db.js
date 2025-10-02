// Connection to MongoDB

const { default: mongoose } = require("mongoose");

const dbConnect = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/post_db");
    console.log("DB connected successfully");
  } catch (error) {
    console.log(error);
  }
};

module.exports = { dbConnect };
