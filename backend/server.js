const express = require("express");
const cors = require("cors");
require("dotenv").config();
const studentRoutes = require("./routes/students");

const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => res.json({message: "Student Management API is running"}));
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
