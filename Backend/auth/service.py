import os
import secrets

from dotenv import load_dotenv

load_dotenv()  # reads Backend/.env (AUTH_USER, AUTH_PASSWORD, COOKIE_SECURE)

SESSION_COOKIE = "session"

# IDs of all active sessions. They never expire, only a logout removes them.
# Kept in memory only, so all sessions are lost on restart.
# Follow-up ticket: store sessions in Postgres.
_sessions: set[str] = set()


def check_credentials(username: str, password: str) -> bool:
    """Checks against the single shared login that all users of the system use."""
    expected_username = os.getenv("AUTH_USER", "")
    expected_password = os.getenv("AUTH_PASSWORD", "")
    if not expected_username or not expected_password:
        return False  # no login configured -> nobody gets in
    # compare_digest takes the same time wherever the strings differ (prevents timing attacks)
    username_ok = secrets.compare_digest(username.encode(), expected_username.encode())
    password_ok = secrets.compare_digest(password.encode(), expected_password.encode())
    return username_ok and password_ok


def create_session() -> str:
    """Creates a new session and returns its random, unguessable ID."""
    session_id = secrets.token_urlsafe(32)
    _sessions.add(session_id)
    return session_id


def is_valid_session(session_id: str) -> bool:
    return session_id in _sessions


def delete_session(session_id: str) -> None:
    _sessions.discard(session_id)