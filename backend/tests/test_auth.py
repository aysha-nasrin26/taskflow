from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_login_invalid_credentials():
    response = client.post(
        "/login",
        data={
            "username": "wrong@gmail.com",
            "password": "wrongpassword"
        }
    )

    assert response.status_code == 401