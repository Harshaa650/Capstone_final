import sqlite3
import json

conn = sqlite3.connect('erabs.db')
cursor = conn.cursor()
cursor.execute("SELECT id, email, role FROM users")
users = cursor.fetchall()
print(json.dumps(users, indent=2))
conn.close()
