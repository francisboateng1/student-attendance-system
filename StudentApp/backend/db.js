const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./attendance.db');

db.serialize(() => {
  // 1. Student Registry
  db.run(`CREATE TABLE IF NOT EXISTS students (
    student_id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    level INTEGER,
    course TEXT DEFAULT 'Computer Engineering'
  )`);

  // 2. Attendance Logs (Linked to Students)
  db.run(`CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'Present',
    FOREIGN KEY (student_id) REFERENCES students(student_id)
  )`);
});

module.exports = db;