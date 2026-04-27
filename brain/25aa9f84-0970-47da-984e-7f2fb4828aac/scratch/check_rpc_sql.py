import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv("backend/.env")

url = os.getenv("SUPABASE_URL")
key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
supabase = create_client(url, key)

print("Checking for exec_sql function...")
try:
    # Try a simple SQL command via RPC
    res = supabase.rpc("exec_sql", {"sql": "SELECT 1"}).execute()
    print("Function exists!")
    print(res.data)
except Exception as e:
    print(f"Function does not exist or access denied: {e}")
