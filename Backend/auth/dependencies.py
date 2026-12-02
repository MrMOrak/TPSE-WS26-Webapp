from typing import Annotated

from fastapi import Cookie, HTTPException, Request, status

from auth.service import SESSION_COOKIE, is_valid_session

# The only routes reachable without a session; every other route is protected automatically
PUBLIC_PATHS = {"/auth/login", "/auth/logout"}

SessionCookie = Annotated[str | None, Cookie(alias=SESSION_COOKIE)]


def require_session(request: Request, session_id: SessionCookie = None) -> None:
    """FastAPI dependency: rejects the request with 401 unless it carries a valid session cookie."""
    if request.url.path in PUBLIC_PATHS:
        return
    if session_id is None or not is_valid_session(session_id):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not logged in")