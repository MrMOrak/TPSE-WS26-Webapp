"""Shared test fixtures: pytest makes them available to every test file in this folder."""

import pytest
from fastapi.testclient import TestClient

from auth.passwords import hash_password
from main import app

TEST_USERNAME = "tester"
TEST_PASSWORD = "test-password"
TEST_PASSWORD_HASH = hash_password(TEST_PASSWORD)  # hashing is slow on purpose, so do it only once


@pytest.fixture
def client(monkeypatch):
    """A fake browser that is NOT logged in; dummy credentials are set for this test only."""
    monkeypatch.setenv("AUTH_USER", TEST_USERNAME)
    monkeypatch.setenv("AUTH_PASSWORD_HASH", TEST_PASSWORD_HASH)
    return TestClient(app)  # sends requests to the app and keeps cookies, like a browser


@pytest.fixture
def logged_in_client(client):
    """The same fake browser, already logged in (it now holds a valid session cookie)."""
    response = client.post("/auth/login", json={"username": TEST_USERNAME, "password": TEST_PASSWORD})
    assert response.status_code == 200
    return client