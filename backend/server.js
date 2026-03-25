require("dotenv").config();
console.log(process.env.JWT_SECRET);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const stdRoutes = require("./Routes/StdRoutes");
const dashRoutes = require("./Routes/dashBoardroutes");

const app = express();

// ✅ Correct CORS (only once)
app.use(cors({
  origin: "https://student-management-system-pi-one.vercel.app",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Student management runs in backend");
});

// Routes
app.use("/students", stdRoutes);
app.use("/dashboard", dashRoutes);

// Server start
app.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
});

// backend/
//   ├── Controllers/
//   │     ├── StudentController.js
//   │     └── DashBoard.js
//   ├── models/
//   │     └── Student.js
//   ├── middleware/
//   │     └── auth.js
//   ├── Routes/
//   │     ├── StdRoutes.js
//   │     └── dashBoardroutes.js
//   ├── .env
//   ├── package.json
//   └── server.js
// ```

// ---

// ## .env file create pannunga:
// ```
// MONGO_URI=your_mongodb_connection_string
// JWT_SECRET=mysecretkey123
// PORT=5000