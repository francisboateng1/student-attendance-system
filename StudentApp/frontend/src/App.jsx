import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import './App.css';

function App() {
  const [records, setRecords] = useState([]);
  const [status, setStatus] = useState("Ready to Scan");
  const [isScanning, setIsScanning] = useState(true);
  
  const [newStudent, setNewStudent] = useState({ id: '', name: '', level: 100 });
  const [regStatus, setRegStatus] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegStatus("Registering...");
    try {
      const response = await fetch('http://localhost:5000/api/students/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          studentId: newStudent.id, 
          fullName: newStudent.name, 
          level: newStudent.level 
        })
      });
      const data = await response.json();
      if (response.ok) {
        setRegStatus(`✅ ${data.message}`);
        setNewStudent({ id: '', name: '', level: 100 }); 
      } else {
        setRegStatus(`❌ ${data.error}`);
      }
    } catch (err) {
      setRegStatus("📡 Server connection failed.");
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/records');
      const data = await response.json();
      setRecords(data);
    } catch (err) {
      console.error("API Link Error:", err);
    }
  };

  useEffect(() => {
    // FIX 1: If we aren't scanning, do not start the camera library
    if (!isScanning) return;

    const scannerId = "reader";
    const scanner = new Html5QrcodeScanner(scannerId, {
      qrbox: { width: 250, height: 250 },
      fps: 5, // Lowered FPS slightly for better performance
    });

    const container = document.getElementById(scannerId);
    if (container && container.innerHTML === "") {
      scanner.render(onScanSuccess, onScanError);
    }

    async function onScanSuccess(result) {
      // Safely shut down the camera FIRST
      try {
        await scanner.clear();
      } catch (e) {
        console.warn("Scanner clear error", e);
      }
      
      setIsScanning(false);
      setStatus("Verifying ID with Database...");

      try {
        const response = await fetch('http://localhost:5000/api/attend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId: result })
        });
        
        const data = await response.json();

        if (response.ok) {
          setStatus(`✅ ${data.message}`);
          fetchHistory(); 
        } else {
          setStatus(`❌ ${data.error}`);
        }
      } catch (err) {
        setStatus("📡 Backend Connection Failed");
      }
    }

    function onScanError(err) {
      // Ignore
    }

    fetchHistory();

    return () => {
      // Cleanup on unmount
      if (document.getElementById(scannerId)) {
        scanner.clear().catch(e => console.log("Cleanup ignored", e));
      }
    };
  }, [isScanning]);

  const resetScanner = () => {
    setIsScanning(true);
    setStatus("Ready to Scan");
  };

  return (
    <div className="app-container">
      <header>
        <h1>🎓 Student Attendance System</h1>
        <p className="status-badge">{status}</p>
      </header>

      <main>
        <section className="admin-panel">
          <h2>Admin: Add New Student</h2>
          <form onSubmit={handleRegister} className="reg-form">
            <input 
              type="text" 
              placeholder="Student ID (e.g. CE-105)" 
              value={newStudent.id}
              onChange={(e) => setNewStudent({...newStudent, id: e.target.value})}
              required
            />
            <input 
              type="text" 
              placeholder="Full Name" 
              value={newStudent.name}
              onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
              required
            />
            <button type="submit" className="reg-btn">Register Student</button>
          </form>
          {regStatus && <p className="reg-feedback">{regStatus}</p>}
        </section>

        {/* FIX 2: We use display block/none instead of deleting the div */}
        <section className="scanner-section">
          <div 
            id="reader" 
            style={{ display: isScanning ? 'block' : 'none', width: '100%', maxWidth: '500px' }}
          ></div>
          
          {!isScanning && (
            <button className="next-btn" onClick={resetScanner}>
              Scan Next Student
            </button>
          )}
        </section>

        <section className="table-section">
          <h2>Today's Attendance Logs</h2>
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>ID</th>
                <th>Time Scanned</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {records.length > 0 ? (
                records.map((row) => (
                  <tr key={row.id}>
                    <td>{row.full_name}</td>
                    <td>{row.student_id}</td>
                    <td>{new Date(row.timestamp).toLocaleTimeString()}</td>
                    <td>
                      <span className={row.status ? row.status.toLowerCase() : ''}>{row.status}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{textAlign: 'center', padding: '20px'}}>
                    No records found today. Start scanning!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default App;