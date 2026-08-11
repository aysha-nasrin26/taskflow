# TaskFlow – Full-Stack Task Management Application

TaskFlow is a full-stack task management application built with **React, FastAPI, SQLAlchemy, and MySQL**.

The application provides secure user authentication, user-specific task management, task search and filtering, pagination, sorting, and task statistics.

---

## 🚀 Features

### 🔐 Authentication & Security

- User Registration
- JWT-based Authentication
- OAuth2 Authentication
- Password Hashing with bcrypt
- Protected API Routes
- User-specific Authorization
- Current User Endpoint
- Token Expiration

### 📋 Task Management

- Create Tasks
- View All Tasks
- View Task by ID
- Update Tasks
- Delete Tasks
- User-specific Task Access

### 🔎 Search & Filtering

- Search Tasks
- Filter Tasks by Status
- Sort Tasks
- Pagination
- Task Statistics

### 🗄️ Database

- MySQL Database
- SQLAlchemy ORM
- Alembic Database Migrations
- Structured Database Models

### ⚡ API

- RESTful API
- Request Validation with Pydantic
- Automatic API Documentation
- Swagger UI
- ReDoc Documentation

---

## 🛠️ Tech Stack

### Frontend

- React
- JavaScript
- Bootstrap
- Vite

### Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic

### Database

- MySQL
- Alembic

### Authentication & Security

- JWT
- OAuth2
- bcrypt
- Password Hashing

### Development Tools

- Git
- GitHub
- VS Code

---

## 🏗️ Project Architecture
--
                    TaskFlow
                       │
                       ▼
                React Frontend
                       │
                 HTTP / REST API
                       │
                       ▼
                 FastAPI Backend
                       │
          ┌────────────┼────────────┐
          │            │            │
          ▼            ▼            ▼
   Authentication   Task CRUD   Validation
          │            │            │
          └────────────┼────────────┘
                       │
                       ▼
                SQLAlchemy ORM
                       │
                       ▼
                  MySQL Database
📁 Project Structure
TaskFlow/
│
├── frontend/
│   ├── public/
│   └── src/
│
├── backend/
|   ├── routers/
│         ├── auth.py
│         └── tasks.py
│   |── alembic/
│
├── auth.py
├── database.py
├── models.py
├── schemas.py
├── main.py
├──models.py
├── alembic.ini
├── requirements.txt
├── .gitignore
└── README.md
🔐 Authentication Flow

TaskFlow uses JWT-based authentication to protect private API endpoints.

User
 │
 ▼
Login
 │
 ▼
FastAPI
 │
 ▼
Validate Credentials
 │
 ▼
Generate JWT
 │
 ▼
Client Receives Token
 │
 ▼
Protected API Request
 │
 ▼
JWT Verification
 │
 ▼
Authorized User
Security Features
Passwords are hashed before being stored.
JWT tokens are generated after successful authentication.
Protected endpoints require a valid access token.
User identity is verified from the JWT.
Users can access only their authorized task data.
Sensitive credentials are stored using environment variables.

Never commit passwords, JWT secret keys, database credentials, or .env files to GitHub.

📌 API Endpoints
Authentication
Method	Endpoint	Description
POST	/register	Register a new user
POST	/login	Authenticate a user
GET	/me	Get current authenticated user
Tasks
Method	Endpoint	Description
POST	/tasks	Create a task
GET	/tasks	Get all tasks
GET	/tasks/{id}	Get a task by ID
PUT	/tasks/{id}	Update a task
DELETE	/tasks/{id}	Delete a task

Update the endpoint names above if your actual FastAPI routes use different paths.

⚙️ Installation
1. Clone the Repository
git clone https://github.com/aysha-nasrin26/fastapi_todo_db.git
cd fastapi_todo_db
🐍 Backend Setup
2. Create a Virtual Environment
python -m venv venv
3. Activate the Virtual Environment
Windows
venv\Scripts\activate
macOS / Linux
source venv/bin/activate
4. Install Dependencies
pip install -r requirements.txt
🗄️ Database Configuration

Create a MySQL database and configure the connection using environment variables.

Create a .env file in the backend root directory:

DATABASE_URL=your_database_url
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
⚠️ Security

Never commit the .env file to GitHub.

Make sure .gitignore contains:

.env
venv/
__pycache__/
🔄 Database Migrations

TaskFlow uses Alembic for database migrations.

Run the migrations using:

alembic upgrade head
▶️ Run the Backend

Start the FastAPI development server:

uvicorn main:app --reload

The backend will be available at:

http://127.0.0.1:8000
📚 API Documentation

FastAPI automatically provides interactive API documentation.

Swagger UI
http://127.0.0.1:8000/docs
ReDoc
http://127.0.0.1:8000/redoc
⚛️ Frontend Setup

Open a new terminal and navigate to the frontend directory:

cd frontend

Install the frontend dependencies:

npm install

Start the React development server:

npm run dev

The frontend URL will be displayed in the terminal by Vite.

🔗 Frontend & Backend Communication

The React frontend communicates with the FastAPI backend through REST API requests.

React Frontend
      │
      │ HTTP Requests
      ▼
FastAPI Backend
      │
      │ SQLAlchemy
      ▼
MySQL Database
📊 Task Management Flow
User Login
    │
    ▼
JWT Authentication
    │
    ▼
Task Dashboard
    │
    ├── Create Task
    ├── View Tasks
    ├── Search Tasks
    ├── Filter Tasks
    ├── Sort Tasks
    ├── Update Task
    └── Delete Task
📸 Screenshots
🔐 Login

Add login page screenshot here.

📊 Dashboard

Add dashboard screenshot here.

📋 Task Management

Add task management screenshot here.

📚 API Documentation

Add Swagger UI screenshot here.

🌐 Live Demo
Frontend

Coming soon.

Backend API

Coming soon.

Swagger Documentation

Coming soon.

Live deployment links will be added after deployment.

🧪 API Testing

The API can be tested using:

FastAPI Swagger UI
Postman
Browser for GET requests
React frontend
🎯 Key Learning Outcomes

This project helped me practice:

Building REST APIs with FastAPI
Full-stack application development
JWT authentication
OAuth2 authentication
Password hashing
Protected API routes
User authorization
CRUD operations
SQLAlchemy ORM
MySQL database integration
Alembic migrations
Pydantic validation
Search and filtering
Pagination
Sorting
React and FastAPI integration
Git and GitHub
🚀 Future Improvements
Docker containerization
Automated testing with Pytest
CI/CD pipeline
Cloud deployment
Refresh token implementation
Role-based access control
Improved frontend state management
👩‍💻 Author

Aysha Nasrin

Aspiring Full-Stack Python Developer

GitHub

https://github.com/aysha-nasrin26

LinkedIn

[(https://www.linkedin.com/in/aysha-nasrin-a5a5b32b0/)]

Portfolio


📄 License

This project is created for learning and portfolio purposes.
