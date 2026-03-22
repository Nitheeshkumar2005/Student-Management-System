const Student = require('../models/Student');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// LOGIN
const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const stdEmail = await Student.findOne({ email });
    if (!stdEmail) {
      return res.status(400).json({ message: "Invalid Email" });
    }

    const stdPassword = await bcrypt.compare(password, stdEmail.password);
    if (!stdPassword) {
      return res.status(400).json({ message: "Invalid password!" });
    }

    const token = jwt.sign(
      { id: stdEmail._id, email: stdEmail.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "Login Successful", token });

  } catch (err) {
    console.log("LOGIN ERROR", err);
    return res.status(400).json({ message: err.message });
  }
};

// REGISTER
const registerStudent = async (req, res) => {
  try {
    const { name, rollNo, marks, email, password } = req.body;

    if (!name || !rollNo || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    const student = await Student.create({
      name,
      rollNo,
      marks: marks || 0,
      email,
      password
    });

    res.json({ message: "Registered Successfully!", student });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// GET STUDENTS + PAGINATION + SEARCH
const getStudents = async (req, res) => {
  try {
    const { page, name, limitStdPerPage, minmarks } = req.query;

    const pagination = parseInt(page) || 1;
    const limitpages = parseInt(limitStdPerPage) || 10;
    const skip = (pagination - 1) * limitpages;

    let filter = {};

    if (name) {
      filter.name = new RegExp(name, "i");
    }

    if (minmarks) {
      filter.marks = { $gte: parseInt(minmarks) };
    }

    const student = await Student.find(filter).skip(skip).limit(limitpages);
    const total = await Student.countDocuments(filter);

    res.json({
      totalStudents: total,
      currentPage: pagination,
      totalPage: Math.ceil(total / limitpages),
      student
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// ADD STUDENT
const AddStudent = async (req, res) => {
  try {
    const { name, rollNo, marks, email, password } = req.body;

    if (!name || !rollNo || marks == undefined || !email || !password) {
      return res.status(400).json({ message: "Give required details" });
    }

    if (marks < 0 || marks > 100) {
      return res.status(400).json({ message: "Marks must be between 0 to 100" });
    }

    const student = await Student.create({ name, rollNo, marks, email, password });
    res.json(student);

  } catch (err) {
    console.log("REAL ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// BULK INSERT
const AddManyStd = async (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ message: "Array of students required" });
    }

    for (let std of req.body) {
      if (
        !std.name || !std.rollNo ||
        std.marks === undefined ||
        std.marks < 0 || std.marks > 100 ||
        !std.password || !std.email
      ) {
        return res.status(400).json({ message: "Invalid student data in array" });
      }
    }

    const manyStd = await Student.insertMany(req.body);
    res.json(manyStd);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE STUDENT
const DeleteStd = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    res.json({ message: `Student ${student.name} deleted` });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE STUDENT
const UpdateStd = async (req, res) => {
  try {
    if (
      req.body.marks !== undefined &&
      (req.body.marks < 0 || req.body.marks > 100)
    ) {
      return res.status(400).json({ message: "Marks must be between 0 and 100" });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedStudent);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getStudents,
  AddStudent,
  DeleteStd,
  UpdateStd,
  AddManyStd,
  loginStudent,
  registerStudent
};