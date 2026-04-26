const express = require('express');
const router = express.Router();
const db = require('../db');

// CONFIG: Set your class start time here
const CLASS_START_HOUR = 8;
const CLASS_START_MINUTE = 15;

router.post('/attend', (req, res) => {
  const { studentId } = req.body;
  const now = new Date();
  
  // Logic to determine status
  let attendanceStatus = "Present";
  
  // Check if current time is past the cutoff
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  if (currentHour > CLASS_START_HOUR || (currentHour === CLASS_START_HOUR && currentMinute > CLASS_START_MINUTE)) {
    attendanceStatus = "Late";
  }

  // 1. Verify Student exists
  db.get("SELECT full_name FROM students WHERE student_id = ?", [studentId], (err, student) => {
    if (!student) return res.status(404).json({ error: "Student ID not found." });

    // 2. Prevent double-scanning for the same day
    const today = now.toISOString().split('T')[0];
    db.get("SELECT id FROM attendance WHERE student_id = ? AND date(timestamp) = ?", [studentId, today], (err, row) => {
      if (row) return res.status(400).json({ error: "Already scanned today." });

      // 3. Insert with the calculated status (Present or Late)
      const sql = `INSERT INTO attendance (student_id, status) VALUES (?, ?)`;
      db.run(sql, [studentId, attendanceStatus], function(err) {
        if (err) return res.status(500).json({ error: "Database error." });
        
        res.json({ 
          message: `Success! ${student.full_name} marked ${attendanceStatus}.`,
          status: attendanceStatus,
          time: now.toLocaleTimeString()
        });
      });
    });
  });
});

module.exports = router;


// GET: Attendance Statistics for Today
router.get('/stats/today', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const sql = `
    SELECT status, COUNT(*) as count 
    FROM attendance 
    WHERE date(timestamp) = ? 
    GROUP BY status`;

  db.all(sql, [today], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


// POST: Register a new student into the database
router.post('/students/register', (req, res) => {
  const { studentId, fullName, level } = req.body;

  if (!studentId || !fullName) {
    return res.status(400).json({ error: "Student ID and Full Name are required." });
  }

  const sql = `INSERT INTO students (student_id, full_name, level) VALUES (?, ?, ?)`;
  
  db.run(sql, [studentId, fullName, level || 100], function(err) {
    if (err) {
      if (err.message.includes("UNIQUE")) {
        return res.status(400).json({ error: "This ID is already registered." });
      }
      return res.status(500).json({ error: "Database error." });
    }
    res.json({ message: `Successfully registered ${fullName}!` });
  });
});