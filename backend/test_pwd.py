import hashlib
import secrets

def verify_pbkdf2(pw: str, stored: str) -> bool:
    try:
        parts = stored.split("$")
        print(f"Parts: {len(parts)}")
        _, iters, salt_hex, hash_hex = parts
        dk = hashlib.pbkdf2_hmac("sha256", pw.encode(), bytes.fromhex(salt_hex), int(iters))
        return secrets.compare_digest(dk.hex(), hash_hex)
    except Exception as e:
        print(f"Error: {e}")
        return False

# Admin hash from DB
admin_hash = "pbkdf2$200000$42d860eb1777bf8dfd7a5f1f98509b45$d337c1d93911e43506c898662fb4d08af6262f65ffd33b2491bea11694719ce4"
print(f"Admin verify: {verify_pbkdf2('admin123', admin_hash)}")

# Manager hash from DB
manager_hash = "pbkdf2$200000$035fb9a8f72b2c9d682e22da62dace4c$92bf15ca4d2933a9999bd88475e2f09cc16fad45335a596c8eb2fc13d36b4b26"
print(f"Manager verify: {verify_pbkdf2('manager123', manager_hash)}")
