import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv("backend/.env")

url = os.getenv("SUPABASE_URL")
key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
supabase = create_client(url, key)

print("Checking resources table structure...")
try:
    # Try to get one resource and see what the ID looks like
    res = supabase.table("resources").select("*").limit(1).execute()
    if res.data:
        print(f"Sample Resource ID: {res.data[0]['id']}")
        print(f"Type: {type(res.data[0]['id'])}")
    else:
        print("No resources found.")
except Exception as e:
    print(f"Error: {e}")
