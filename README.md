# 📚 GradeMaster - MERN Student Management System

**GradeMaster** is a comprehensive, full-stack MERN (MongoDB, Express, React, Node.js) application designed to streamline educational management. Teachers can efficiently manage courses, track student attendance, assign grades, and monitor academic progress in one centralized platform.

## ✨ Key Features

### 👨‍🏫 **Teacher Authentication**
- Secure login with username and password
- Persistent session management using Redux
- Auto-logout on session expiration

### 📖 **Course Management**
- Create and manage multiple courses
- Assign courses to students via bulk enrollment
- View course details, students, and average grades
- Delete courses and manage enrollments

### 👥 **Student Management**
- Add students individually or import in bulk
- Track complete student profiles (name, ID, email, phone, address, DOB)
- Search students by ID across the system
- View student-specific grades and performance

### 📝 **Attendance Tracking**
- Record daily attendance for each course
- Bulk attendance updates for entire classes
- Mark students as present/absent
- View attendance history by date and course

### ✏️ **Assignment Management**
- Create multiple assignments per course
- Set due dates and total points
- Students submit assignments
- Teachers grade submissions with points and feedback
- Automatic grade recalculation after grading

### 📊 **Exam Management**
- Create exams with scheduled dates
- Record exam submissions and scores
- Provide detailed feedback on exams
- Track exam performance trends

### 📈 **Automatic Grade Calculation**
- Real-time grade computation from assignments and exams
- Formula: `Final Grade = (Assignment Average + Exam Average) / 2`
- Automatic updates to student enrollment records
- Export average scores by course

## 🛠️ Tech Stack

### **Frontend**
- **Framework:** React 18.3.1 with Vite
- **State Management:** Redux Toolkit (@reduxjs/toolkit)
- **HTTP Client:** Axios (REST API integration)
- **UI Framework:** Material-UI (MUI) + DaisyUI + Tailwind CSS
- **Routing:** React Router DOM v6
- **Icons:** FontAwesome
- **Data Processing:** Papa Parse (CSV), XLSX (Excel)
- **Date Utilities:** date-fns

### **Backend**
- **Runtime:** Node.js (ES Modules)
- **Server Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Dev Tool:** Nodemon (auto-reload)
- **Middleware:** CORS, Body Parser, Express JSON
- **Environment:** dotenv for configuration

## 🏗️ System Architecture

Frontend (React with Redux) ↔ REST API (Express) ↔ Database (MongoDB)

**Data Flow:**
1. User interacts with React components
2. Actions dispatched to Redux Thunks
3. Axios sends REST requests to Express API
4. Backend processes with MongoDB queries
5. Response updates Redux store
6. UI re-renders with new state

## 📚 Key Data Models

- **Teacher:** Authentication & course management
- **Course:** Course details linked to teacher
- **Student:** Student profiles and information
- **Enrollment:** Student-Course link with grades
- **Attendance:** Daily attendance tracking
- **Assignment:** Assignment definitions and submissions
- **Exam:** Exam definitions and submissions

## 🚀 Quick Start

### **Prerequisites**
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### **Installation**

**1. Backend Setup**
```bash
cd server
npm install
# Create .env with MONGODB_URI and PORT=3000
npm start
```

**2. Frontend Setup**
```bash
npm install
# Create .env with VITE_SERVER_URL=http://localhost:3000
npm run dev
```

**3. Access Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## 📋 API Endpoints

### Teacher Routes
- `POST /teacher/login` - Authentication
- `POST /teacher` - Create teacher

### Course Routes
- `POST /course` - Create course
- `POST /course/fetch` - Get teacher's courses

### Student Routes
- `GET /student` - Get all students
- `POST /student` - Add students
- `POST /student/id` - Get students by course
- `POST /student/delete` - Delete student

### Attendance Routes
- `POST /attendance` - Add attendance
- `POST /attendance/getAll` - Get attendance
- `PUT /attendance` - Update attendance

### Assignment Routes
- `POST /assignment` - Create assignment
- `POST /assignment/get` - Get assignments
- `POST /assignment/submission/add` - Grade submission
- `POST /assignment/submission/get` - Get submissions

### Exam Routes
- `POST /exam/get` - Get exams
- `POST /exam/add` - Create exam
- `POST /exam/add/submission` - Grade submission
- `POST /exam/submission/get` - Get submissions

### Enrollment Routes
- `POST /enrollment` - Create enrollment
- `POST /enrollment/delete` - Delete enrollment
- `POST /enrollment/student` - Add student
- `POST /enrollment/avg` - Get averages

## 📂 Project Structure

```
grade_master/
├── src/                    # Frontend React
│   ├── pages/             # Page components
│   ├── components/         # Reusable components
│   ├── redux/             # State management
│   ├── actions/           # Redux async thunks
│   ├── api/               # API configuration
│   └── assets/            # Images & static files
├── server/                # Backend Express
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── controller/        # Business logic
│   └── server.js          # App entry point
├── package.json           # Frontend dependencies
├── vite.config.js         # Vite config
└── README.md              # This file
```

## 🔄 Grade Calculation

Grades are automatically calculated using:
```
Final Grade = (Assignment Average + Exam Average) / 2
```

This updates automatically when assignments or exams are graded.

## 🔐 Security Notes

- Store passwords securely (use bcrypt in production)
- Use JWT tokens for stateless authentication
- Implement role-based access control
- Validate all inputs on backend
- Use HTTPS in production environment

## 🎯 Future Enhancements

- JWT authentication & authorization
- Role-based access control (RBAC)
- Mobile app (React Native)
- Real-time notifications (Socket.io)
- Advanced analytics & reporting
- PDF report generation
- LMS integrations
- Email notifications
- Dark mode support

## 📝 Project Status

✅ **Completed**
- Core authentication
- Course management
- Student management
- Attendance tracking
- Assignment & exam management
- Grade calculation

🔄 **In Development**
- Enhanced UI/UX
- Reporting features

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/Feature`)
3. Commit changes (`git commit -m 'Add Feature'`)
4. Push to branch (`git push origin feature/Feature`)
5. Open a Pull Request

## 📄 License

MIT License - Feel free to use this project for educational purposes.

## 📧 Contact

- **GitHub:** [@mohammadsh99](https://github.com/mohammadsh99)
- **Project:** [GradeMaster-MERN](https://github.com/mohammadsh99/GradeMaster-MERN)

## 🙏 Acknowledgments

Built with passion using the MERN stack. Thanks to the open-source community.
# Grade-Master
