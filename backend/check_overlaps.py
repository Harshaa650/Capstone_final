"""
check_overlaps.py
-----------------
Utility script to detect any existing overlapping (conflicting) bookings
in the database. Run this standalone before applying any SQL overlap constraints.

Usage:
    python check_overlaps.py
"""
from database import Database
import os
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()


def check_overlaps():
    print("=" * 60)
    print("ERABS — Overlapping Booking Checker")
    print("=" * 60)

    db = Database()

    if db.use_supabase:
        # ── Supabase path ──────────────────────────────────────────
        print("Database: Supabase")
        try:
            from supabase_client import get_supabase_service
            supabase = get_supabase_service()
            result = (
                supabase.table("bookings")
                .select("id, resource_id, start_time, end_time, status, user_id")
                .in_("status", ["pending", "approved"])
                .execute()
            )
            bookings = result.data
        except Exception as e:
            print(f"[ERROR] Could not fetch bookings from Supabase: {e}")
            return
    else:
        # ── SQLite path ────────────────────────────────────────────
        print("Database: SQLite")
        all_bks = db.get_bookings({"status": "pending"}) + db.get_bookings({"status": "approved"})
        # Normalise to plain dicts
        bookings = [
            {
                "id": b.get("id"),
                "resource_id": b.get("resource_id"),
                "start_time": b.get("start_time"),
                "end_time": b.get("end_time"),
                "status": b.get("status"),
                "user_id": b.get("user_id"),
            }
            for b in all_bks
        ]

    print(f"Fetched {len(bookings)} active (pending/approved) bookings.\n")

    def _parse(val) -> datetime:
        if isinstance(val, datetime):
            return val.replace(tzinfo=None) if val.tzinfo else val
        return datetime.fromisoformat(str(val).replace("Z", "+00:00")).replace(tzinfo=None)

    overlaps: list[tuple] = []

    for i in range(len(bookings)):
        for j in range(i + 1, len(bookings)):
            b1 = bookings[i]
            b2 = bookings[j]

            # Only compare bookings for the SAME resource
            if str(b1["resource_id"]) != str(b2["resource_id"]):
                continue

            s1, e1 = _parse(b1["start_time"]), _parse(b1["end_time"])
            s2, e2 = _parse(b2["start_time"]), _parse(b2["end_time"])

            # Classic overlap: max(start) < min(end)
            if max(s1, s2) < min(e1, e2):
                overlaps.append((b1, b2))
                print(f"[CONFLICT] Resource {b1['resource_id']}")
                print(f"   Booking 1: {b1['id']}  ({b1['start_time']}  →  {b1['end_time']})  status={b1['status']}")
                print(f"   Booking 2: {b2['id']}  ({b2['start_time']}  →  {b2['end_time']})  status={b2['status']}")
                print()

    print("-" * 60)
    if not overlaps:
        print("✅  No overlapping bookings found. Safe to apply migration.")
    else:
        print(
            f"⚠️  Found {len(overlaps)} overlapping booking pair(s).\n"
            "    Resolve them before applying any SQL UNIQUE/EXCLUDE constraint."
        )
    print("=" * 60)


if __name__ == "__main__":
    check_overlaps()
