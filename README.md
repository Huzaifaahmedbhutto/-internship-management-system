# Advanced Internship Management System (MERN Stack)

A full-stack internship record management system built with **MongoDB, Express.js, React, and Node.js**. Built as a Week 3 enhancement of the internship tracking project.

## ✨ Features

- 🔐 **Login/Register Authentication** — JWT-based, passwords hashed with bcrypt
- 🔍 **Search** — search internship records by student name, company, or role
- 🎯 **Filter** — filter by status (Applied / Ongoing / Completed / Rejected)
- 📄 **Pagination** — server-side pagination with next/previous controls
- ✅ **Success & Error Messages** — toast notifications for every action
- 🎨 **Modern UI** — clean, responsive design built with Tailwind CSS
- 🛡️ **Input Validation** — both frontend (inline field errors) and backend (express-validator + Mongoose schema validation)
- 🔒 **Protected Routes** — each user only sees and manages their own records

## 🗂️ Project Structure

```
internship-management-system/
├── backend/
│   ├── config/db.js
│   ├── controllers/        # authController.js, internshipController.js
│   ├── middleware/         # authMiddleware, errorMiddleware, validateRequest
│   ├── models/             # User.js, Internship.js
│   ├── routes/             # authRoutes.js, internshipRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/axios.js
    │   ├── context/AuthContext.jsx
    │   ├── components/     # StatusBadge, InternshipModal, ConfirmDialog, ProtectedRoute
    │   ├── pages/           # Login, Register, Dashboard
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🚀 Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder (copy from `.env.example`):

```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=any_long_random_secret_string
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

Get your `MONGO_URI` from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register):
1. Create a free (M0) cluster
2. Create a database user (username + password)
3. Network Access → Add IP → Allow Access from Anywhere
4. Connect → Drivers → copy the connection string, replace `<password>` with your DB user's password

Run the backend:
```bash
npm run dev
```
Server runs at `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` folder (copy from `.env.example`):
```
VITE_API_URL=http://localhost:5000/api
```

Run the frontend:
```bash
npm run dev
```
App runs at `http://localhost:5173`

### 3. Usage

1. Register a new account
2. Log in
3. Add internship records (student name, company, role, status, dates, stipend, etc.)
4. Use the search bar and status filter to narrow down records
5. Edit or delete records as needed
6. Navigate pages using the pagination controls

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Tailwind CSS, Axios, react-hot-toast |
| Backend | Node.js, Express.js, express-validator |
| Database | MongoDB (Mongoose ODM) |
| Auth | JWT + bcryptjs |

## 📸 Screenshots

_Add screenshots of Login, Register, Dashboard (with data), Add/Edit modal, and empty/search states here before submitting._

## 📄 License

Built for educational/internship purposes.
