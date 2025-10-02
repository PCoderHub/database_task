const express = require("express");
const app = express();
const postRoutes = require("./routes/postRoutes");
const { dbConnect } = require("./config/db");

const port = 3000;

app.use(express.json());

// Connection to DB
dbConnect();

// Routes
app.use("/", postRoutes);

// Connection to server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
