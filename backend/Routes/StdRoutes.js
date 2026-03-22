const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/auth");

const {
  getStudents,
  AddStudent,
  AddManyStd,
  DeleteStd,
  UpdateStd,
  loginStudent,
  registerStudent
} = require('../Controllers/StudentController');

router.post("/login", loginStudent);
router.post("/register", registerStudent);
router.get("/", verifyToken, getStudents);
router.post("/", AddStudent);
router.post("/bulk", verifyToken, AddManyStd);
router.delete("/:id", verifyToken, DeleteStd);
router.put("/:id", verifyToken, UpdateStd);

module.exports = router;