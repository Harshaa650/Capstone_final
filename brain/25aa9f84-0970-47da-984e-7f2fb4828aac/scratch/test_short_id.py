import os
from dotenv import load_dotenv
from supabase import create_client

load_dotenv("backend/.env")

url = os.getenv("SUPABASE_URL")
key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
supabase = create_client(url, key)

print("Checking column types...")
try:
    # Query information_schema
    result = supabase.rpc("get_table_info", {"table_name": "resources"}).execute()
    print(result.data)
except Exception as e:
    print(f"RPC failed, trying direct query if possible...")
    try:
        # In Supabase, you can't run arbitrary SQL via the client easily unless you have a function
        # But we can try to insert a non-uuid and see if it fails
        print("Testing if '1' is a valid ID...")
        test_res = supabase.table("resources").insert({"id": "1", "name": "Test Short ID"}).execute()
        print("Successfully inserted '1'!")
        # Clean up
        supabase.table("resources").delete().eq("id", "1").execute()
    except Exception as e2:
        print(f"Failed to insert '1': {e2}")
