const router = require("express").Router();
const Question = require("../schemas/question");
const Admin = require("../schemas/admin");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const verifyAdminToken = require("../middleware/verifyAdminToken");
const questionQueue = require("../queues/statusQueues");

router.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  try {
    const existingAdmin = await Admin.findOne({ username });
    if (existingAdmin) {
      return res.status(400).json({ message: "Admin already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newAdmin = new Admin({ username, password: hashedPassword });
    await newAdmin.save();
    const token = generateToken(newAdmin._id);
    res
      .status(201)
      .json({ message: "Admin created successfully", token: token, username: username });
  } catch (error) {
    console.error("Error creating admin:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = generateToken(admin._id);
    res.status(200).json({ token, adminId: admin._id, username: username });
  } catch (error) {
    console.error("Error logging in admin:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/myQuestions", verifyAdminToken, async (req, res) => {
  try {
    const questions = await Question.find({ CreatedBy: req.adminId });
    if (questions.length === 0) {
      return res
        .status(404)
        .json({ message: "No questions found for this admin" });
    }
    const sanitizedQuestions = questions.map((question) => {
      const obj = question.toObject();
      delete obj.CreatedBy;
      return obj;
    });
    return res.status(200).json(sanitizedQuestions);
  } catch (error) {
    console.error("Error fetching questions:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/updateQuestion/:id", verifyAdminToken, async (req, res) => {
  const questionId = req.params.id;
  const { question, options, startTime, duration } = req.body;
  try {
    const updatedQuestion = await Question.findByIdAndUpdate(
      questionId,
      {
        QuestionText: question,
        Options: options,
        StartTime: startTime,
        Duration: duration,
      },
      {
        new: true,
      }
    );
    if (!updatedQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }
    const startTimeQuestion = new Date(startTime);
    const endTime = new Date(startTimeQuestion.getTime() + duration * 60 * 1000);
    const delayToLive = Math.max(0, startTimeQuestion - new Date());
    const delayToPast = Math.max(0, endTime - new Date());
    // Add job to mark as live
    await questionQueue.add(
      "go-live",
      { questionId: updatedQuestion._id },
      { delay: delayToLive, jobId: `go-live-${updatedQuestion._id}` }
    );

    await questionQueue.add(
      "go-past",
      { questionId: updatedQuestion._id },
      { delay: delayToPast, jobId: `go-past-${updatedQuestion._id}` }
    );
    res.status(200).json({ message: "Question updated successfully" });
  } catch (error) {
    console.error("Error updating question:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/deleteQuestion/:id", verifyAdminToken, async (req, res) => {
  const questionId = req.params.id;
  try {
    const deletedQuestion = await Question.findByIdAndDelete(questionId);
    if (!deletedQuestion) {
      return res.status(404).json({ message: "Question not found" });
    }
    res.status(200).json({ message: "Question deleted successfully" });
  } catch (error) {
    console.error("Error deleting question:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.post("/questionUpload", verifyAdminToken, async (req, res) => {
  const { question, options, startTime, duration } = req.body;
  try {
    const newQuestion = new Question({
      QuestionText: question,
      Options: options,
      StartTime: startTime,
      Duration: duration,
      status: "upcoming",
      CreatedBy: req.adminId,
    });
    await newQuestion.save();
    const startTimeQuestion = new Date(startTime);
    const endTime = new Date(startTimeQuestion.getTime() + duration * 60 * 1000);
    const delayToLive = Math.max(0, startTimeQuestion - new Date());
    const delayToPast = Math.max(0, endTime - new Date());
    // Add job to mark as live
    await questionQueue.add(
      "go-live",
      { questionId: newQuestion._id },
      { delay: delayToLive, jobId: `go-live-${newQuestion._id}` }
    );

    await questionQueue.add(
      "go-past",
      { questionId: newQuestion._id },
      { delay: delayToPast, jobId: `go-past-${newQuestion._id}` }
    );
    res.status(201).json({ message: "Question uploaded successfully" });

  } catch (error) {
    console.error("Error uploading question:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});
module.exports = router;
