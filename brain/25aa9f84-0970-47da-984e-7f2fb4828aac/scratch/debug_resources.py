import os
import sys
from dotenv import load_dotenv

# Add backend to path
sys.path.insert(0, "backend")

from database import db
from main import ResourceOut
from pydantic import ValidationError

load_dotenv("backend/.env")

print("Testing database.get_resources()...")
try:
    resources = db.get_resources()
    print(f"Success! Found {len(resources)} resources.")
    if resources:
        print(f"First resource ID: {resources[0]['id']} (type: {type(resources[0]['id'])})")
        
        # Test Pydantic validation
        print("Testing Pydantic validation (ResourceOut)...")
        try:
            validated = [ResourceOut(**r).model_dump() for r in resources]
            print("Pydantic validation passed!")
        except ValidationError as ve:
            print(f"Pydantic validation failed: {ve}")
            for r in resources:
                try:
                    ResourceOut(**r)
                except Exception as e:
                    print(f"Failed on resource: {r['name']}")
                    print(f"Error: {e}")
                    break

except Exception as e:
    print(f"Database error: {e}")
    import traceback
    traceback.print_exc()
