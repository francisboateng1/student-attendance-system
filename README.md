''' student-attendance-system
│
├── /src 
│   ├── /components      # Reusable UI (Buttons, Navbar) 
│   ├── /pages           # Main Views (Scanner.js, Dashboard.js)
│   ├── /hooks           # Logic for Camera/Database calls
│   ├── App.js           # Main Entry Point
│   └── index.js         # Root file
│
├── /public              # Static assets (Images, Icons)
├── package.json         # Project dependencies
└── README.md     '''    # How to run the app 






​🎓 Student Attendance System (React + Node.js)

## ​A Collaborative Computer Engineering Project
# ​📌 Project Overview
​The goal is to build a modern, QR-based attendance tracking system. Instead of manual calling, students present a unique QR code to a camera (laptop/tablet), which instantly logs their attendance into a centralized database.
​🚀 Key Features (The Roadmap)
• ​[ ] QR Scanner Module: Real-time camera feed to detect and decode student IDs.
• ​[ ] Admin Dashboard: A React-based table showing who is "Present" vs "Absent."
• ​[ ] Manual Entry: A backup way for teachers to mark attendance if a student forgets their ID.
• ​[ ] CSV Export: Ability to download the attendance list as an Excel/CSV file for school records.
• ​[ ] Live Clock: A synced server-side timestamp to prevent students from "faking" the time.
​🛠️ Technology Stack
• ​Frontend: React.js (Vite)
• ​Backend: Node.js + Express
• ​Database: SQLite (Simple & Serverless)
• ​QR Logic: react-qr-reader
• ​Styling: Tailwind CSS (Optional) or Standard CSS

​📂 Team Responsibilities (GitHub Roles)
# Name           # Role               #Core Task
@Lead Project   ManagerRepo        setup, Database Schema, & Deployment.
@Member2        Frontend Dev        Build the Scanner Component and UI Layout.
@Member3        Backend DevCreate    API Endpoints (/mark-attendance, /get-students).


💻 Setup Instructions for Collaborators
​Follow these steps to get the project running locally:
# 1.clone the repository

git clone [REPO_LINK_HERE]
cd student-attendance-system


# 2. Install Dependencies:
# For Frontend
cd frontend && npm install
# For Backend
cd backend && npm install

# 3. Running the App:
• ​Open two terminals.
• ​In Terminal 1 (Backend): npm start
• ​In Terminal 2 (Frontend): npm run dev


🚦 Git Workflow Rules (Important!)
​To avoid breaking the code, we follow these rules:
• ​Never push directly to the main branch.
• ​Create a new branch for every feature: git checkout -b feature/your-feature-name.
• ​Open a Pull Request (PR) and wait for one teammate to review it before merging.
• ​Keep commit messages clear (e.g., feat: added QR scanner logic).
​Project Goals for this Week:
• ​[ ] Initialize React project with Vite.
• ​[ ] Successfully scan a sample QR code and display the text on screen.
• ​[ ] Connect the Frontend to a "Hello World" Backend API.
