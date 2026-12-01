import os

from fastapi import APIRouter, Depends, HTTPException, Response, status

from auth.dependencies import SessionCookie, require_session
from auth.schemas import LoginRequest
from auth.service import SESSION_COOKIE, SESSION_LIFETIME, check_credentials, create_session, delete_session

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login")
def login(credentials: LoginRequest, response: Response) -> dict[str, bool]:
    if not check_credentials(credentials.username, credentials.password):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Wrong username or password")

    response.set_cookie(
        key=SESSION_COOKIE,
        value=create_session(),
        max_age=int(SESSION_LIFETIME.total_seconds()),  # expiry date -> cookie survives a browser restart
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


@router.get("/status", dependencies=[Depends(require_session)])
def session_status() -> dict[str, bool]:
    """Lets the frontend check whether its session is still valid (200 = yes, 401 = no)."""
    return {"logged_in": True}