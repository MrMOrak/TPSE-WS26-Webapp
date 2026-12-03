from fastapi import Depends, FastAPI

from auth.dependencies import require_session
from auth.routes import router as auth_router

app = FastAPI(dependencies=[Depends(require_session)])  # every route requires a valid session
app.include_router(auth_router)

@app.get("/")
def root():
    return {"message": "Hello World vom Backend"}
