import os
import psycopg
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "Hello World vom Backend"}

@app.get("/health/db")
def health_db():
    with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
        return {"db": conn.execute("SELECT 1").fetchone()[0]}