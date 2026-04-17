# 🚀 Task Manager Pro - Full Stack Application

![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)
![Node](https://img.shields.io/badge/Node-%3E%3D18.0.0-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)

---

## 📌 Brief Description

**Task Manager Pro** is a production-ready full-stack task management system built as a backend developer internship assignment. It demonstrates modern industry practices including JWT authentication, role-based access control (RBAC), and a scalable architecture. The application features a robust Node.js backend and a responsive React frontend.

---

## ✨ Features

### 🔐 Authentication & Authorization

* JWT-based authentication (7-day expiry)
* Role-Based Access Control (User/Admin)
* Password hashing using bcryptjs
* Protected routes (frontend & backend)
* Account activation/deactivation (Admin only)

### 🛠️ Admin Features

* User management (activate/deactivate users)
* View all users with pagination
* System dashboard with statistics
* Manage all tasks across users

### 👤 User Features

* Full CRUD operations for tasks
* Advanced filtering (status, priority, search)
* Task statistics dashboard
* Priority levels (Low, Medium, High)
* Due date tracking with overdue indicators

### 🛡️ Security Features

* Rate limiting (API/Auth/Task creation)
* Helmet.js security headers with CSP
* CORS protection with whitelist
* Input validation & sanitization
* MongoDB injection prevention
* XSS protection
* Global error handling middleware

---

## 🧰 Tech Stack

| Frontend        | Backend            | DevOps / Tools   |
| --------------- | ------------------ | ---------------- |
| React 18        | Node.js            | Docker           |
| Vite            | Express.js         | Docker Compose   |
| React Router v6 | MongoDB            | Winston Logging  |
| Axios           | Mongoose ODM       | Swagger API Docs |
| react-hot-toast | JWT (jsonwebtoken) | Postman          |
| date-fns        | bcryptjs           |                  |
| CSS3            | express-validator  |                  |

---

## 🏗️ Architecture

```id="arch1"
React Frontend
      │
      ▼
 API Layer (Express)
      │
      ▼
 Middleware (Auth, Validation, Rate Limiting)
      │
      ▼
 Controllers (Auth / Task)
      │
      ▼
 MongoDB Database (Mongoose ODM)
```

---

## ⚡ Quick Start

### 📋 Prerequisites

* Node.js >= 18
* MongoDB 7.0
* npm / yarn
* Docker (optional)

---

### 📥 Clone Repository

```bash
git clone <https://github.com/lonekaiser04/Task-Manager-Pro>
cd task-manager-pro
```

---

### 🔧 Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run seed:admin
npm start
```

---

### 🎨 Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

---

### 🔑 Default Credentials

| Role  | Email                                         | Password |
| ----- | --------------------------------------------- | -------- |
| Admin | [adminkaiser@gmail.com](mailto:adminkaiser@gmail.com) | admin123 |
| User  | [user@example.com](mailto:user@example.com)   | user123  |

---

## 📁 Project Structure

### Backend

```id="backendtree"
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
├── logs/
├── .env.example
├── package.json
├── server.js
```

---

### Frontend

```id="frontendtree"
frontend/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── package.json
```

---

## 📡 API Endpoints

| Method | Endpoint              | Access  | Description     |
| ------ | --------------------- | ------- | --------------- |
| POST   | /auth/register        | Public  | Register user   |
| POST   | /auth/login           | Public  | Login user      |
| GET    | /auth/me              | Private | Get profile     |
| PUT    | /auth/me              | Private | Update profile  |
| POST   | /auth/change-password | Private | Change password |
| GET    | /auth/users           | Admin   | Get all users   |
| GET    | /tasks                | Private | Get tasks       |
| POST   | /tasks                | Private | Create task     |
| GET    | /tasks/:id            | Private | Get task        |
| PUT    | /tasks/:id            | Private | Update task     |
| DELETE | /tasks/:id            | Private | Delete task     |
| GET    | /tasks/admin/all      | Admin   | Get all tasks   |

---

## 🧪 Testing

```bash
npm run test:db
npm run test:api
```

---

## 🐳 Docker Deployment

```bash
docker-compose up -d
```

**Services:**

* MongoDB
* Backend API
* Frontend (Nginx)

---

## ⚙️ Environment Variables

### Backend

| Variable   | Description               |
| ---------- | ------------------------- |
| MONGO_URI  | MongoDB connection string |
| JWT_SECRET | Secret key for JWT        |
| PORT       | Server port               |
| NODE_ENV   | Environment mode          |

---

### Frontend

| Variable     | Description     |
| ------------ | --------------- |
| VITE_API_URL | Backend API URL |

---

## 🔐 Security Implementations

| Feature           | Implementation     |
| ----------------- | ------------------ |
| Rate Limiting     | express-rate-limit |
| Authentication    | JWT                |
| Password Security | bcryptjs hashing   |
| Headers Security  | Helmet.js          |
| Validation        | express-validator  |
| Logging           | Winston            |

---

## ✅ Assignment Requirements Checklist

| Requirement               | Status |
| ------------------------- | ------ |
| JWT Authentication        | ✅      |
| Password Hashing          | ✅      |
| Role-Based Access Control | ✅      |
| CRUD Operations           | ✅      |
| API Versioning            | ✅      |
| Error Handling            | ✅      |
| API Documentation         | ✅      |
| MongoDB Schema            | ✅      |
| React Frontend            | ✅      |
| Input Sanitization        | ✅      |
| Scalable Structure        | ✅      |
| Docker Deployment         | ✅      |
| Scalability Documentation | ✅      |

---

## 📚 Documentation Links

* Swagger UI: `/api-docs`
* Postman Collection: `Task-Manager-API.postman_collection.json`
* Scalability Doc: `SCALABILITY.md` 

---

## 📸 Screenshots

* Login Page UI
* Dashboard with Task Stats
* Admin Panel
* Task List & Filters
* Swagger API Docs

---

## 🚀 Future Enhancements

* Email notifications for tasks
* Real-time updates with WebSockets
* Mobile app (React Native)
* Dark mode UI
* File attachments in tasks
* OAuth (Google/GitHub login)
* Advanced analytics dashboard
* Multi-language support
* AI-based task suggestions

---

## 👨‍💻 Author

* Name: Kaiser Mohiuddin
* GitHub: https://github.com/lonekaiser04
* LinkedIn: https://www.linkedin.com/in/kaiser-mohiuddin-4432862b3
* Portfolio: https://kaisermohiuddin.me

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙌 Acknowledgments

* Internship Assignment Guidelines
* Open Source Community
* Node.js & React Ecosystem

---

**⭐ If you found this project useful, consider giving it a star!**
