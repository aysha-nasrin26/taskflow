from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def get_token():
    response = client.post(
        "/login",
        data={
            "username": "ayshanasrin@gmail.com",
            "password": "1234"
        }
    )
    assert response.status_code == 200
    return response.json()["access_token"]

token = get_token()
headers = {
    "Authorization": f"Bearer {token}"
}
def test_create_task():
    response = client.post(
        "/tasks",
        headers=headers,
        json={
            "title": "Pytest Task",
            "priority": "High",
            "status": "Pending",
            "deadline": "2026-08-20"
        }
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Task Added Successfully"
    
def test_get_tasks():
    response = client.get(
        "/tasks",
        headers=headers
    )

    assert response.status_code == 200
    assert isinstance(response.json(), list)
    
def get_token():
    response = client.post(
        "/login",
        data={
            "username": "ayshanasrin@gmail.com",
            "password": "1234"
        }
    )
    assert response.status_code == 200
    return response.json()["access_token"]

def test_get_tasks_without_token():
    response = client.get("/tasks")
    assert response.status_code == 401
    
def test_create_task_without_token():
    response = client.post(
        "/tasks",
        json={
            "title": "Learn Pytest",
            "priority": "High",
            "status": "Pending",
            "deadline": "2026-08-20"
        }
    )
    assert response.status_code == 401
    
def test_update_task_without_token():
    response = client.put(
        "/tasks/1",
        json={
            "title": "Updated Task",
            "priority": "High",
            "status": "Completed",
            "deadline": "2026-08-20"
        }
    )
    assert response.status_code == 401
    
def test_delete_task_without_token():
    response = client.delete("/tasks/1")
    assert response.status_code == 401