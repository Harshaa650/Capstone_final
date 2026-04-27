import requests

base_url = "http://localhost:8000"

def test_api():
    try:
        # Login
        print("Attempting login...")
        resp = requests.post(f"{base_url}/api/auth/login", data={"username": "admin@erabs.io", "password": "admin123"})
        if resp.status_code != 200:
            print(f"Login failed: {resp.status_code} {resp.text}")
            return
        
        token = resp.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}
        
        # Dashboard
        print("Fetching dashboard summary...")
        resp = requests.get(f"{base_url}/api/analytics/summary", headers=headers)
        print(f"Summary: {resp.status_code}")
        if resp.status_code != 200:
            print(resp.text)
            
        # Resources
        print("Fetching resources...")
        resp = requests.get(f"{base_url}/api/resources", headers=headers)
        print(f"Resources: {resp.status_code}")
        if resp.status_code != 200:
            print(resp.text)
            
    except Exception as e:
        print(f"Connection error: {e}")

if __name__ == "__main__":
    test_api()
