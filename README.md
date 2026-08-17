# 🚀 TaskFlow

A modern **Full Stack Task Management Application** built using **FastAPI**, **React**, **MySQL**, and **SQLAlchemy**.

TaskFlow helps users securely organize and manage daily tasks with JWT Authentication, CRUD operations, dashboard statistics, search, filtering, sorting, pagination, and automated API testing.

---

# 📌 Features

## 🔐 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Protected Routes
- Password Hashing using Passlib (bcrypt)

---

## 📋 Task Management

- Create Task
- View Tasks
- Edit Task
- Delete Task
- Update Task Status
- Set Task Priority (High / Medium / Low)
- Set Task Deadline

---

## 📊 Dashboard

- Welcome User
- Total Tasks
- Pending Tasks
- In Progress Tasks
- Completed Tasks
- Real-time Task Statistics

---

## 🔍 Productivity Features

- Search Tasks
- Filter Tasks by Status
- Sort Tasks
- Pagination
- Toast Notifications

---

## 🎨 User Interface

- Modern Dark Theme
- Responsive Design
- Bootstrap UI
- Reusable React Components
- Clean Dashboard Layout

---

# 🧪 API Testing

API testing is implemented using **Pytest**.

### Tested Endpoints

- Login API
- Create Task API
- Get Tasks API
- Update Task API
- Delete Task API
- Protected Routes
- Unauthorized Access

---

# 🛠 Tech Stack

## Frontend

- React
- React Router DOM
- Axios
- Bootstrap
- React Toastify

## Backend

- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Passlib (bcrypt)
- Alembic

## Database

- MySQL

## Testing

- Pytest
- FastAPI TestClient

---

# 📂 Project Structure

```text
TaskFlow
│
├── backend
│   ├── alembic
│   ├── routers
│   ├── tests
│   ├── auth.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── security.py
│   ├── main.py
│   ├── requirements.txt
│   └── .env
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── styles
│   │   └── screenshots
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/aysha-nasrin26/TaskFlow.git

cd TaskFlow
```

---

## 2️⃣ Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file inside the **backend** folder.

```env
DATABASE_URL=mysql+pymysql://username:password@localhost/fastapi

SECRET_KEY=your_secret_key

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=60
```

Run the backend:

```bash
uvicorn main:app --reload
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# 📖 API Documentation

FastAPI automatically generates API documentation.

Swagger UI

```
http://127.0.0.1:8000/docs
```

ReDoc

```
http://127.0.0.1:8000/redoc
```

---

# 📸 Screenshots

- Login Page
- Dashboard
- Task Management
- Swagger UI

---

# 🎯 Main Functionalities

- JWT Authentication
- Protected APIs
- CRUD Operations
- Dashboard Statistics
- Search
- Filter
- Sort
- Pagination
- Deadline Management
- Priority Management
- Responsive UI
- Dark Theme
- API Testing with Pytest

---

# 📚 What I Learned

Through this project, I gained hands-on experience with:

- FastAPI REST API Development
- SQLAlchemy ORM
- Alembic Database Migration
- JWT Authentication
- Password Hashing
- Protected Routes
- React Hooks
- React State Management
- Axios API Integration
- CRUD Operations
- Search, Filter & Sorting
- Pagination
- Dashboard Analytics
- Component-Based UI Design
- API Testing using Pytest
- Git & GitHub Workflow
- Merge Conflict Resolution
- Interactive Rebase

---

# 🚀 Future Improvements

- Drag & Drop Task Management
- Calendar View
- Email Notifications
- Task Categories
- File Attachments
- User Profile
- Password Reset
- Email Verification
- Team Collaboration

---

# 👩‍💻 Developer

## Aysha Nasrin

**Aspiring Full Stack Python Developer**

### Skills

- Python
- FastAPI
- React
- MySQL
- SQLAlchemy
- REST APIs
- JWT Authentication

### GitHub

https://github.com/aysha-nasrin26

---

## ⭐ Support

If you like this project, don't forget to **⭐ Star** the repository.
