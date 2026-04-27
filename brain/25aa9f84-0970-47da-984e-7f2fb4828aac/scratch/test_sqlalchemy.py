import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv("backend/.env")

db_url = os.getenv("DATABASE_URL")
if not db_url:
    print("DATABASE_URL not found")
    exit(1)

# Ensure it's using psycopg2 for direct execution if possible
# SQLAlchemy URL might be postgresql+psycopg://...
print(f"Connecting to {db_url.split('@')[1] if '@' in db_url else db_url}...")

try:
    engine = create_engine(db_url)
    with engine.connect() as conn:
        print("Successfully connected via SQLAlchemy!")
        
        # Try to check id column type of resources
        result = conn.execute(text("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'resources' AND column_name = 'id'"))
        row = result.fetchone()
        if row:
            print(f"Column 'id' type: {row[1]}")
        else:
            print("Could not find column 'id' in 'resources'")

except Exception as e:
    print(f"Connection failed: {e}")
