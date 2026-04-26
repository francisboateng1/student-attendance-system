const fs = require('fs');
const path = require('path');

const dbSource = path.join(__dirname, 'data', 'attendance.db');
const backupDir = path.join(__dirname, 'backups');

// Create backup folder if it doesn't exist
if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir);
}

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const dbBackup = path.join(backupDir, `attendance-backup-${timestamp}.db`);

// Copy the file
fs.copyFile(dbSource, dbBackup, (err) => {
    if (err) throw err;
    console.log(`✅ Backup Successful: ${dbBackup}`);
});