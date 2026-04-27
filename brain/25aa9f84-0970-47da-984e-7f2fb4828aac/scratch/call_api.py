import requests

BASE_URL = "http://localhost:8000/api"

def get_token():
    response = requests.post(
        f"{BASE_URL}/auth/login",
        data={"username": "employee@erabs.io", "password": "employee123"}
    )
    return response.json()["access_token"]

token = get_token()
print(f"Token: {token[:10]}...")

response = requests.get(
    f"{BASE_URL}/resources",
    headers={"Authorization": f"Bearer {token}"}
)

print(f"Status: {response.status_code}")
try:
    print(f"Body: {response.json()}")
except:
    print(f"Body (text): {response.text}")
