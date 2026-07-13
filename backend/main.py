from django.tasks import task
from fastapi import FastAPI
from pydantic import BaseModel
from database import engine
from models import Base, Task, User
from database import SessionLocal
from schemas import TaskCreate, TaskResponse, Token, UserCreate, UserLogin, UserResponse
from fastapi import Depends
from sqlalchemy.orm import Session
from database import get_db
from fastapi import HTTPException
from auth import create_access_token, hash_password, verify_password, SECRET_KEY, ALGORITHM
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from routers.auth import router as auth_router
from routers.tasks import task_router
from fastapi.middleware.cors import CORSMiddleware

#create a object of OAuth2PasswordBearer class
oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="login"#need tokken use login endpoint
)
Base.metadata.create_all(bind=engine)

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(task_router)