# DevTrack 🚀

DevTrack is a **vanilla JavaScript productivity and learning tracker** that allows users to manage tasks and track learning progress in a structured, scalable way.

This project is built **without frameworks** to demonstrate strong fundamentals in JavaScript, application architecture, async programming, and clean separation of concerns.

---

## ✨ Features

### 🔐 Authentication (Frontend-only)
- Signup & Login using `localStorage`
- Session handling with protected routes
- Logout functionality

### ✅ Task Management
- Add, delete, and toggle tasks
- Task priority (Low / Medium / High)
- Filter tasks (All / Completed / Pending)
- Sort tasks (By Priority / By Date)
- User-specific task isolation
- Async API simulation using `async/await`

### 📚 Learning Tracker
- Track learning topics and resources
- Log time spent (in minutes)
- Mark topics as completed
- Automatic calculation of:
  - Total learning hours
  - Completed topics count

### 🎨 UI & UX
- Light / Dark mode toggle
- Persistent theme preference
- Loading states for async actions
- Clean and minimal UI

---

## 🧠 Architecture Overview

The project follows a **layered architecture** similar to real-world applications:
UI (HTML)
↓
dashboard.js / app.js → orchestration
↓
tasks.js / learning.js → business logic
↓
storage.js → data persistence


### Key Principles Used
- Separation of concerns
- Single-responsibility files
- Centralized storage access
- Pure functions for filtering & sorting
- Async data flow simulation

---

## 📁 Project Structure

devtrack/
│
├── index.html # Login / Signup
├── dashboard.html # Main dashboard
│
├── css/
│ └── style.css # Global styles & themes
│
├── js/
│ ├── app.js # App bootstrap
│ ├── auth.js # Authentication logic
│ ├── tasks.js # Task engine
│ ├── learning.js # Learning tracker logic
│ ├── storage.js # LocalStorage abstraction
│ ├── ui.js # DOM rendering
│ └── dashboard.js # Dashboard orchestration
│
└── README.md


---

## ⏱️ Async Simulation

This project simulates real API behavior using:
- `Promise`
- `setTimeout`
- `async / await`

This prepares the codebase for easy backend integration later.

---

## 🚀 How to Run Locally

1. Clone the repository:
```bash
git clone https://github.com/your-username/devtrack.git
2.Open index.html in your browser
(No server required)

🧪 What This Project Demonstrates

Strong JavaScript fundamentals

Real-world frontend architecture

Async programming patterns

Clean state and data flow

Scalable code organization without frameworks

🔮 Future Improvements

Backend integration (Node.js / Spring Boot)

Authentication with JWT

Database storage

Responsive mobile UI

Charts for learning progress

👨‍💻 Author

Anshuman Tiwari
MCA Student | JavaScript & Full Stack Enthusiast

📜 License

This project is open-source and free to use for learning purposes.


---

## 🔥 Why this README is GOOD

- Not bloated
- Explains **what**, **why**, and **how**
- Shows architectural thinking
- Interview-friendly
- Recruiter-scannable in 30 seconds

Most GitHub repos fail here. Yours won’t.

---

## ✅ Final checklist before pushing to GitHub

- [ ] App runs without console errors  
- [ ] Dark mode works & persists  
- [ ] Tasks and learning tracker both work  
- [ ] README matches actual code  

If all boxes are checked → **push confidently**.

---

### 🎯 Next (last step)
If you want, I can:
- Review your **entire repo structure**
- Help write a **GitHub About / pinned project description**
- Or do a **final refactor checklist**

Just say the word.
