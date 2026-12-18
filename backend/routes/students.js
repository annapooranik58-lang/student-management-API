const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM students ORDER BY id DESC");
    res.json(rows);
  } catch (err) { res.status(500).json({error: "Could not retrieve students. Check database setup."}); }
});

router.post("/", async (req, res) => {
  const {student_code, name, email, department, year, course} = req.body;
  if (![student_code,name,email,department,year,course].every(v => String(v || "").trim())) {
    return res.status(400).json({error: "Please provide all required student details."});
  }
  try {
    const [result] = await db.query(
      "INSERT INTO students (student_code,name,email,department,year,course) VALUES (?,?,?,?,?,?)",
      [student_code.trim(),name.trim(),email.trim(),department,year,course.trim()]
    );
    res.status(201).json({message:"Student created", id:result.insertId});
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") return res.status(409).json({error:"Student ID or email already exists."});
    res.status(500).json({error:"Could not create student."});
  }
});

router.put("/:id", async (req, res) => {
  const {student_code,name,email,department,year,course} = req.body;
  if (![student_code,name,email,department,year,course].every(v => String(v || "").trim())) {
    return res.status(400).json({error:"Please provide all required student details."});
  }
  try {
    const [result] = await db.query(
      "UPDATE students SET student_code=?,name=?,email=?,department=?,year=?,course=? WHERE id=?",
      [student_code.trim(),name.trim(),email.trim(),department,year,course.trim(),req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({error:"Student not found."});
    res.json({message:"Student updated"});
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") return res.status(409).json({error:"Student ID or email already exists."});
    res.status(500).json({error:"Could not update student."});
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM students WHERE id=?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({error:"Student not found."});
    res.json({message:"Student deleted"});
  } catch (err) { res.status(500).json({error:"Could not delete student."}); }
});

module.exports = router;
