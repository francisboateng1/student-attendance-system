const db = require('./db');

db.serialize(() => {
  const stmt = db.prepare("INSERT OR IGNORE INTO students (student_id, full_name, level) VALUES (?, ?, ?)");
  stmt.run("CE-101", "Isaac Newton", 100);
  stmt.run("CE-102", "Marie Curie", 100);
  stmt.run("CE-103", "Nikola Tesla", 100);
  stmt.finalize();
  console.log("🌱 Database seeded with test students!");
});