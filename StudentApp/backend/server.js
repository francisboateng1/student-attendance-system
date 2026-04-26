const express = require('express');
const cors = require('cors');
const db = require('./db'); // Import the DB we just made
const app = express();

app.use(cors());
app.use(express.json());

// ENDPOINT: Register a new student (Admin feature)
app.post('/api/students/register', (req, res) => {
  const { studentId, fullName, level } = req.body;
  const sql = `INSERT INTO students (student_id, full_name, level) VALUES (?, ?, ?)`;
  
  db.run(sql, [studentId, fullName, level], (err) => {
    if (err) return res.status(400).json({ error: "Student ID already exists." });
    res.json({ message: "Student registered successfully!" });
  });
});

// ENDPOINT: Log Attendance (The Scanner calls this)
app.post('/api/attend', (req, res) => {
  const { studentId } = req.body;

  // 1. Verify student exists
  db.get("SELECT full_name FROM students WHERE student_id = ?", [studentId], (err, student) => {
    if (!student) return res.status(404).json({ error: "Unknown Student ID" });

    // 2. Check if already scanned today
    const today = new Date().toISOString().split('T')[0];
    db.get("SELECT id FROM attendance WHERE student_id = ? AND date(timestamp) = ?", [studentId, today], (err, row) => {
      if (row) return res.status(400).json({ error: "Already marked present today." });

      // 3. Mark success
      db.run("INSERT INTO attendance (student_id) VALUES (?)", [studentId], () => {
        res.json({ message: `Welcome, ${student.full_name}!` });
      });
    });
  });
});

app.listen(5000, () => console.log("Backend Engine Online on Port 5000"));