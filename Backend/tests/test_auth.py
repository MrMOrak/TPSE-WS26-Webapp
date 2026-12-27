"""Tests for login, logout and the session cookie."""


def test_wrong_password_is_rejected(client):
    # A wrong password gets 401 and does not unlock any route
    response = client.post("/auth/login", json={"username": "tester", "password": "wrong"})
    assert response.status_code == 401
    assert client.get("/auth/status").status_code == 401


def test_made_up_cookie_is_rejected(client):
    # A cookie the user invented is not accepted
    client.cookies.set("session", "made-up-id")
    assert client.get("/auth/status").status_code == 401


def test_login_sets_persistent_httponly_cookie(client):
    # The correct login sets a long-lasting cookie that is hidden from JavaScript
    response = client.post("/auth/login", json={"username": "tester", "password": "test-password"})
    assert response.status_code == 200
    cookie = response.headers["set-cookie"]
    assert "Max-Age=34560000" in cookie  # 400 days in seconds
    assert "HttpOnly" in cookie


def test_logged_in_client_passes_route_protection(logged_in_client):
    # With a valid session cookie, protected routes answer 200
    assert logged_in_client.get("/auth/status").status_code == 200


def test_logout_ends_session(logged_in_client):
    # After logout, protected routes are locked again
    logged_in_client.post("/auth/logout")
    assert logged_in_client.get("/auth/status").status_code == 401
    

def test_old_session_is_rejected_after_logout(logged_in_client):
    # Logout also deletes the browser cookie, so we put the old one back:
    # the server itself must reject the old session
    old_session_id = logged_in_client.cookies["session"]
    logged_in_client.post("/auth/logout")
    logged_in_client.cookies.set("session", old_session_id)
    assert logged_in_client.get("/auth/status").status_code == 401
