import os

from fastapi import APIRouter, HTTPException, Response, status

from auth.dependencies import SessionCookie
from auth.schemas import LoginRequest
from auth.service import SESSION_COOKIE, check_credentials, create_session, delete_session
from auth.service import SESSION_COOKIE, check_credentials, create_session, delete_session

COOKIE_MAX_AGE = 400 * 24 * 60 * 60  # 400 days in seconds, the longest lifetime browsers allow

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login")
def login(credentials: LoginRequest, response: Response) -> dict[str, bool]:
    if not check_credentials(credentials.username, credentials.password):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong username or password")

    response.set_cookie(
        key=SESSION_COOKIE,
        value=create_session(),
        max_age=COOKIE_MAX_AGE,  # without it, the browser deletes the cookie when it is closed
        httponly=True,   # JavaScript cannot read the cookie -> XSS cannot steal the session
        samesite="lax",  # not sent on cross-site POSTs -> protects against CSRF
        secure=os.getenv("COOKIE_SECURE", "false") == "true",  # set to true in production (HTTPS only)
        path="/",
    )
    return {"logged_in": True}


@router.post("/logout")
def logout(response: Response, session_id: SessionCookie = None) -> dict[str, bool]:
    if session_id:
        delete_session(session_id)  # invalidate on the server, not just in the browser
    response.delete_cookie(SESSION_COOKIE, path="/")
    return {"logged_in": False}


@router.get("/status")
def session_status() -> dict[str, bool]:
    """Lets the frontend check whether its session is still valid (200 = yes, 401 = no)."""
    return {"logged_in": True}