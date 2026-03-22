const std = require('../models/Student');

// TOTAL COUNT
const getAllstdCount = async (req, res) => {
  try {
    const totalStd = await std.countDocuments();
    res.json({ totalStudents: totalStd });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
};

// TOP SCORER
const topScorer = async (req, res) => {
  try {
    const toper = await std.find().sort({ marks: -1 }).limit(1);
    res.json({ topper: toper });
  } catch (err) {
    res.status(500).json({ message: "error" });
  }
};

// AVERAGE MARKS
const average = async (req, res) => {
  try {
    const avgMarks = await std.aggregate([{
      $group: {
        _id: null,
        averageMarks: { $avg: "$marks" }
      }
    }]);
    res.json(avgMarks[0]);
  } catch (err) {
    res.status(500).json({ message: "invalid marksavg" });
  }
};

module.exports = {
  getAllstdCount,
  topScorer,
  average
};