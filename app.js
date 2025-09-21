const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const adminRoutes = require("./routes/admin");
const questionRoutes = require("./routes/question");
const cookieParser = require("cookie-parser");
const userRoutes = require("./routes/user"); // Import the new user route
const PORT = process.env.PORT || 3000;
require("dotenv").config();


// Mongoose database connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));


app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(bodyParser.json());
app.use(cookieParser());
app.use("/admin", adminRoutes);
app.use("/questions", questionRoutes);
app.use("/users", userRoutes); // Register the new user route

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});