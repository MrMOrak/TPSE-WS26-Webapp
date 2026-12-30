import os
import secrets
from datetime import datetime, timedelta, timezone

from dotenv import load_dotenv

from auth.passwords import verify_password

load_dotenv()  # reads Backend/.env (AUTH_USER, AUTH_PASSWORD_HASH, COOKIE_SECURE)

SESSION_COOKIE = "session"
SESSION_LIFETIME = timedelta(days=7)

# Session ID -> expiry time. Kept in memory only, so all sessions are lost on restart.
# Follow-up ticket: store sessions in Postgres.
_sessions: dict[str, datetime] = {}


def _now() -> datetime:
    return datetime.now(timezone.utc)


def check_credentials(username: str, password: str) -> bool:
    """Checks against the single shared login that all users of the system use."""
    expected_username = os.getenv("AUTH_USER", "")
    password_hash = os.getenv("AUTH_PASSWORD_HASH", "")
    if not expected_username or not password_hash:
        return False  # no login configured -> nobody gets in
    # compare_digest takes the same time wherever the strings differ (prevents timing attacks)
    username_ok = secrets.compare_digest(username.encode(), expected_username.encode())
    password_ok = verify_password(password, password_hash)
    return username_ok and password_ok


def create_session() -> str:
    """Creates a new session and returns its random, unguessable ID."""
    session_id = secrets.token_urlsafe(32)
    _sessions[session_id] = _now() + SESSION_LIFETIME
    return session_id


def is_valid_session(session_id: str) -> bool:
    expires_at = _sessions.get(session_id)
    if expires_at is None:
        return False
    if expires_at <= _now():
        delete_session(session_id)  # clean up the expired session
        return False
    return True


def delete_session(session_id: str) -> None:
    _sessions.pop(session_id, None)