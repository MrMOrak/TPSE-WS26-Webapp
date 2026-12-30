"""Tests for hashing and checking the shared password."""

from auth.passwords import hash_password, verify_password


def test_correct_password_is_accepted():
    # The password matches the hash that was created from it
    assert verify_password("test-password", hash_password("test-password"))


def test_wrong_password_is_rejected():
    # Any other password does not match the hash
    assert not verify_password("wrong", hash_password("test-password"))


def test_same_password_gives_different_hashes():
    # Each hash gets its own random salt
    assert hash_password("test-password") != hash_password("test-password")


def test_invalid_input_is_rejected_without_error():
    # bcrypt raises an error for passwords over 72 bytes and for broken hashes; the login must answer "wrong", not crash
    assert not verify_password("x" * 73, hash_password("test-password"))
    assert not verify_password("test-password", "not-a-hash")