import sqlite3
import os

db_path = "backend/erabs.db"
if not os.path.exists(db_path):
    print(f"Database {db_path} not found")
    exit(1)

conn = sqlite3.connect(db_path)
cursor = conn.cursor()

print("Checking SQLite resources...")
try:
    cursor.execute("SELECT id, name FROM resources")
    rows = cursor.fetchall()
    for row in rows:
        print(f"ID: {row[0]}, Name: {row[1]}")
except Exception as e:
    print(f"Error: {e}")
finally:
    conn.close()
