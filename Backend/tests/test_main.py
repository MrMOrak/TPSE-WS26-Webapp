def test_root_returns_hello_message(logged_in_client):
    response = logged_in_client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Hello World vom Backend"}


def test_root_requires_login(client):
    assert client.get("/").status_code == 401


def test_unknown_route_returns_404(client):
    assert client.get("/gibt-es-nicht").status_code == 404