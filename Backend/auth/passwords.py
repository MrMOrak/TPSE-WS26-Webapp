from getpass import getpass

import bcrypt


def hash_password(password: str) -> str:
    # The random salt is part of the result, so it does not need to be stored separately
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode(), password_hash.encode())
    except ValueError:
        return False  # password longer than 72 bytes or broken hash in .env


# Creates the line for .env, run from Backend/: python -m auth.passwords
if __name__ == "__main__":
    new_password = getpass("New password: ")
    if not new_password or new_password != getpass("Repeat password: "):
        raise SystemExit("Passwords are empty or do not match")
    print(f"AUTH_PASSWORD_HASH='{hash_password(new_password)}'")

