const router = require("express").Router();
// const Question = require("../schemas/question"); // Commented out
// const Admin = require("../schemas/admin"); // Commented out
const bcrypt = require("bcrypt");
// const generateToken = require("../utils/generateToken"); // Commented out
// const verifyAdminToken = require("../middleware/verifyAdminToken"); // Commented out
// const questionQueue = require("../queues/statusQueues"); // Commented out

router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    // const existingAdmin = await Admin.findOne({ username }); // Commented out
    // if (existingAdmin) {
    //   return res.status(400).json({ message: "Admin already exists" });
    // }
    const hashedPassword = await bcrypt.hash(password, 10);
    // const newAdmin = new Admin({ username, password: hashedPassword }); // Commented out
    // await newAdmin.save(); // Commented out
    // const token = generateToken(newAdmin._id); // Commented out
    res
      .status(201)
      .json({ message: "Admin created successfully", token: "mock_token", username: username }); // Simplified response
  } catch (error) {
    console.error("Error creating admin:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    // const admin = await Admin.findOne({ username }); // Commented out
    // if (!admin) {
    //   return res.status(404).json({ message: "Admin not found" });
    // }
    // const isMatch = await bcrypt.compare(password, admin.password); // Commented out
    // if (!isMatch) {
    //   return res.status(401).json({ message: "Invalid credentials" });
    // }
    // const token = generateToken(admin._id); // Commented out
    // res.status(200).json({ token, adminId: admin._id, username: username }); // Commented out
    res.status(200).json({ token: "mock_token", adminId: "123", username: username }); // Simplified response
  } catch (error) {
    console.error("Error logging in admin:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// All other routes are commented out as they depend on the database and job queue
/*
router.get("/myQuestions", verifyAdminToken, async (req, res) => { ... });
router.post("/updateQuestion/:id", verifyAdminToken, async (req, res) => { ... });
router.delete("/deleteQuestion/:id", verifyAdminToken, async (req, res) => { ... });
router.post("/questionUpload", verifyAdminToken, async (req, res) => { ... });
*/

module.exports = router;