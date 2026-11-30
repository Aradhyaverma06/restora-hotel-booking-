import os
import gzip
import time
import sqlite3
import uuid
from collections import defaultdict
from datetime import datetime, date, timedelta, timezone
from functools import wraps
from flask import Flask, request, jsonify, session, send_from_directory, Response
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__, static_folder="static", static_url_path="")
app.secret_key = os.environ.get("SECRET_KEY", "restora-room-booking-secret-2026")
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = os.environ.get("FLASK_ENV") == "production"
app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(days=7)

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "restora.db")

# Strong salted PBKDF2-SHA256 hashing (600,000 iterations — OWASP recommended & macOS Python 3.9 safe)
HASH_METHOD = "pbkdf2:sha256:600000"

# Explicit India Standard Time (UTC+05:30)
IST = timezone(timedelta(hours=5, minutes=30))


def now_ist():
    return datetime.now(IST)


def today_ist():
    return now_ist().date()


# Login brute-force protection (max 5 failed attempts per 5 minutes)
LOGIN_ATTEMPTS = defaultdict(list)
MAX_LOGIN_ATTEMPTS = 5
LOGIN_WINDOW_SECONDS = 300


def _prune_attempts(key):
    cutoff = time.time() - LOGIN_WINDOW_SECONDS
    LOGIN_ATTEMPTS[key] = [ts for ts in LOGIN_ATTEMPTS[key] if ts > cutoff]
    return LOGIN_ATTEMPTS[key]


def is_rate_limited(key):
    return len(_prune_attempts(key)) >= MAX_LOGIN_ATTEMPTS


def record_failed_login(key):
    _prune_attempts(key)
    LOGIN_ATTEMPTS[key].append(time.time())


def clear_login_attempts(key):
    LOGIN_ATTEMPTS.pop(key, None)


# Staff accounts stored securely on the backend only
STAFF_CREDENTIALS = {
    "desk@restora.in": {
        "password_hash": generate_password_hash(
            os.environ.get("STAFF_PASSWORD", "restora123"),
            method=HASH_METHOD
        ),
        "name": "Front Desk Receptionist",
        "role": "Receptionist"
    },
    "manager@restora.in": {
        "password_hash": generate_password_hash(
            os.environ.get("MANAGER_PASSWORD", "manager123"),
            method=HASH_METHOD
        ),
        "name": "Duty Hotel Manager",
        "role": "Manager"
    }
}


def staff_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if not session.get("staff"):
            return jsonify({"ok": False, "error": "Receptionist authentication required."}), 401
        return fn(*args, **kwargs)
    return wrapper


@app.before_request
def enforce_same_origin_csrf():
    """Block cross-site POST/PUT/PATCH/DELETE requests to /api/* endpoints."""
    if request.method in ("POST", "PUT", "PATCH", "DELETE") and request.path.startswith("/api/"):
        origin = request.headers.get("Origin")
        if origin and request.host_url and not request.host_url.startswith(origin.rstrip("/") + "/"):
            return jsonify({"ok": False, "error": "Cross-origin request blocked."}), 403


@app.after_request
def optimize_response(response):
    # Security headers (Lighthouse Best Practices 100)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "SAMEORIGIN"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"

    # Cache static assets in production only; disable stale cache in local dev
    if request.path.endswith((".css", ".js", ".webp", ".png", ".jpg", ".svg")):
        if os.environ.get("FLASK_ENV") == "production":
            response.headers["Cache-Control"] = "public, max-age=31536000, immutable"
        else:
            response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"

    # Built-in Gzip compression for text/HTML/CSS/JS/JSON
    if (
        response.status_code < 200
        or response.status_code >= 300
        or response.direct_passthrough
        or "Content-Encoding" in response.headers
        or "gzip" not in request.headers.get("Accept-Encoding", "").lower()
    ):
        return response

    content_type = response.headers.get("Content-Type", "")
    if any(t in content_type for t in ("text/", "application/javascript", "application/json", "image/svg+xml")):
        data = response.get_data()
        if len(data) > 500:
            compressed = gzip.compress(data, compresslevel=6)
            response.set_data(compressed)
            response.headers["Content-Encoding"] = "gzip"
            response.headers["Content-Length"] = str(len(compressed))
            response.headers["Vary"] = "Accept-Encoding"
    return response


@app.route("/robots.txt")
def robots_txt():
    return Response("User-agent: *\nAllow: /\nDisallow: /staff\n", mimetype="text/plain")


def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def ensure_column(cur, table, column, col_def):
    cols = [r["name"] for r in cur.execute(f"PRAGMA table_info({table})").fetchall()]
    if column not in cols:
        cur.execute(f"ALTER TABLE {table} ADD COLUMN {column} {col_def}")


def seed_initial_data(cur):
    hotels = [
        ("Restora Central Hotel", "Bengaluru", "MG Road", 4.7, "English,Hindi,Kannada"),
        ("Restora Airport Suites", "Bengaluru", "Devanahalli", 4.5, "English,Hindi,Kannada"),
        ("Restora Marine Drive", "Mumbai", "Churchgate", 4.8, "English,Hindi,Marathi,French"),
        ("Restora Beachfront Stay", "Goa", "Calangute", 4.6, "English,Hindi,French"),
        ("Restora Pink City Hotel", "Jaipur", "MI Road", 4.6, "English,Hindi,French"),
        ("Restora Connaught Suites", "New Delhi", "Connaught Place", 4.7, "English,Hindi")
    ]
    cur.executemany(
        "INSERT INTO hotels (name, city, area, rating, languages) VALUES (?, ?, ?, ?, ?)",
        hotels
    )

    room_types = [
        (1, "Standard Double Room", "Comfortable queen room with ergonomic work desk, smart TV, and high-speed Wi-Fi.",
         3200, 2, 4, "1 Queen Bed", 260, "Free Wi-Fi,Air Conditioning,Work Desk,Smart TV", 24,
         "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (1, "Executive King Suite", "Spacious king room with skyline view, lounge seating, and complimentary breakfast.",
         5200, 3, 2, "1 King Bed", 390, "Free Wi-Fi,Breakfast Included,City View,Mini Fridge,Air Conditioning", 24,
         "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (2, "Transit Twin Room", "Soundproofed twin-bed room ideal for business travelers and early flights.",
         2800, 2, 5, "2 Twin Beds", 240, "Free Wi-Fi,24h Check-in,Air Conditioning,Coffee Maker,Work Desk", 24,
         "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (3, "Deluxe Sea-View Room", "Bright room overlooking the bay with private balcony and dedicated workspace.",
         6800, 2, 3, "1 King Bed", 350, "Free Wi-Fi,Balcony,Breakfast Included,Air Conditioning,Room Service", 48,
         "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (4, "Family Poolside Room", "Large ground-floor room with two queen beds and direct pool courtyard access.",
         5500, 4, 3, "2 Queen Beds", 450, "Free Wi-Fi,Pool Access,Breakfast Included,Free Parking,Air Conditioning", 48,
         "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (5, "Superior City Room", "Modern room with king bed, rain shower, and central access to city landmarks.",
         3600, 2, 3, "1 King Bed", 290, "Free Wi-Fi,Breakfast Included,Air Conditioning,Parking", 24,
         "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (6, "Premier Business King", "Quiet corner room with ergonomic workstation, espresso bar, and metro connectivity.",
         4900, 2, 3, "1 King Bed", 330, "Free Wi-Fi,Work Desk,Breakfast Included,Airport Shuttle,Air Conditioning", 24,
         "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (4, "Oceanfront Sunset Suite", "Panoramically framed coastal suite with private plunge deck, rain shower, and artisan breakfast.",
         7200, 3, 2, "1 King Bed", 480, "Free Wi-Fi,Pool Access,Balcony,Breakfast Included,Air Conditioning", 48,
         "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&fm=webp&q=75"),
        (5, "Heritage Courtyard Suite", "Rajasthani sandstone accents with carved jharokha seating, soaking tub, and courtyard views.",
         5800, 3, 3, "1 King Bed", 410, "Free Wi-Fi,Breakfast Included,Air Conditioning,Room Service,Parking", 24,
         "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&fm=webp&q=75")
    ]
    cur.executemany("""
        INSERT INTO room_types
        (hotel_id, name, description, base_rate, max_guests, total_inventory, bed_type, size_sqft, amenities, cancellation_hours, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, room_types)


def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.executescript("""
    CREATE TABLE IF NOT EXISTS hotels (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        city TEXT NOT NULL,
        area TEXT NOT NULL,
        rating REAL NOT NULL,
        languages TEXT NOT NULL DEFAULT 'English,Hindi'
    );

    CREATE TABLE IF NOT EXISTS room_types (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        hotel_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        base_rate INTEGER NOT NULL,
        max_guests INTEGER NOT NULL,
        total_inventory INTEGER NOT NULL,
        bed_type TEXT NOT NULL,
        size_sqft INTEGER NOT NULL,
        amenities TEXT NOT NULL,
        cancellation_hours INTEGER NOT NULL DEFAULT 24,
        image_url TEXT NOT NULL,
        FOREIGN KEY (hotel_id) REFERENCES hotels(id)
    );

    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        booking_ref TEXT UNIQUE NOT NULL,
        idempotency_key TEXT UNIQUE NOT NULL,
        room_type_id INTEGER NOT NULL,
        assigned_room_no TEXT DEFAULT 'Unassigned',
        guest_name TEXT NOT NULL,
        guest_email TEXT NOT NULL,
        guest_phone TEXT NOT NULL,
        guests_count INTEGER NOT NULL,
        check_in TEXT NOT NULL,
        check_out TEXT NOT NULL,
        nights INTEGER NOT NULL,
        nightly_rate_snapshot INTEGER NOT NULL,
        discount_amount_snapshot INTEGER DEFAULT 0,
        occasion_label_snapshot TEXT DEFAULT 'Standard Rate',
        taxes_snapshot INTEGER NOT NULL,
        total_amount INTEGER NOT NULL,
        refund_amount INTEGER DEFAULT 0,
        status TEXT NOT NULL DEFAULT 'confirmed',
        payment_method TEXT DEFAULT 'Pay at Property',
        payment_status TEXT DEFAULT 'Due at Check-in',
        transaction_id TEXT DEFAULT 'PAY-ON-ARRIVAL',
        special_requests TEXT DEFAULT '',
        created_at TEXT NOT NULL,
        FOREIGN KEY (room_type_id) REFERENCES room_types(id)
    );

    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL
    );
    """)

    ensure_column(cur, "hotels", "languages", "TEXT NOT NULL DEFAULT 'English,Hindi'")
    ensure_column(cur, "bookings", "discount_amount_snapshot", "INTEGER DEFAULT 0")
    ensure_column(cur, "bookings", "occasion_label_snapshot", "TEXT DEFAULT 'Standard Rate'")
    ensure_column(cur, "bookings", "payment_method", "TEXT DEFAULT 'Pay at Property'")
    ensure_column(cur, "bookings", "payment_status", "TEXT DEFAULT 'Due at Check-in'")
    ensure_column(cur, "bookings", "transaction_id", "TEXT DEFAULT 'PAY-ON-ARRIVAL'")

    if cur.execute("SELECT COUNT(*) FROM hotels").fetchone()[0] == 0:
        seed_initial_data(cur)
    else:
        lang_map = {
            "Bengaluru": "English,Hindi,Kannada",
            "Mumbai": "English,Hindi,Marathi,French",
            "Goa": "English,Hindi,French",
            "Jaipur": "English,Hindi,French",
            "New Delhi": "English,Hindi"
        }
        for city, langs in lang_map.items():
            cur.execute(
                "UPDATE hotels SET languages = ? WHERE city = ? AND (languages IS NULL OR languages = 'English,Hindi')",
                (langs, city)
            )

        # Auto-seed the 2 additional suites into existing databases without resetting restora.db
        extra_rooms = [
            (4, "Oceanfront Sunset Suite", "Panoramically framed coastal suite with private plunge deck, rain shower, and artisan breakfast.",
             7200, 3, 2, "1 King Bed", 480, "Free Wi-Fi,Pool Access,Balcony,Breakfast Included,Air Conditioning", 48,
             "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&fm=webp&q=75"),
            (5, "Heritage Courtyard Suite", "Rajasthani sandstone accents with carved jharokha seating, soaking tub, and courtyard views.",
             5800, 3, 3, "1 King Bed", 410, "Free Wi-Fi,Breakfast Included,Air Conditioning,Room Service,Parking", 24,
             "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=600&fm=webp&q=75")
        ]
        for r in extra_rooms:
            if not cur.execute("SELECT 1 FROM room_types WHERE name = ?", (r[1],)).fetchone():
                cur.execute("""
                    INSERT INTO room_types
                    (hotel_id, name, description, base_rate, max_guests, total_inventory, bed_type, size_sqft, amenities, cancellation_hours, image_url)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, r)

    conn.commit()
    conn.close()


# ==================== PRICING & INVENTORY HELPERS ====================

def count_available_rooms(cur, room_type_id, check_in_str, check_out_str):
    rt = cur.execute("SELECT total_inventory FROM room_types WHERE id = ?", (room_type_id,)).fetchone()
    if not rt:
        return 0
    total_inv = rt["total_inventory"]

    overlapping = cur.execute("""
        SELECT check_in, check_out FROM bookings
        WHERE room_type_id = ?
          AND status IN ('confirmed', 'pending', 'checked_in')
          AND check_in < ?
          AND check_out > ?
    """, (room_type_id, check_out_str, check_in_str)).fetchall()

    ci = date.fromisoformat(check_in_str)
    co = date.fromisoformat(check_out_str)
    min_avail = total_inv
    day = ci
    while day < co:
        day_str = day.isoformat()
        booked = sum(1 for b in overlapping if b["check_in"] <= day_str < b["check_out"])
        min_avail = min(min_avail, total_inv - booked)
        day += timedelta(days=1)

    return max(0, min_avail)


def calculate_pricing(base_rate, check_in_str, check_out_str, occasion_code="auto"):
    ci = date.fromisoformat(check_in_str)
    co = date.fromisoformat(check_out_str)
    nights = max(1, (co - ci).days)
    raw_subtotal = base_rate * nights

    discount_pct = 0
    occasion_label = "Standard Rate"
    occ = (occasion_code or "auto").strip()

    if occ == "FESTIVE15":
        discount_pct = 0.15
        occasion_label = "Festive Offer (15% Off)"
    elif occ == "ROMANCE12":
        discount_pct = 0.12
        occasion_label = "Anniversary Offer (12% Off)"
    elif occ == "WORK10":
        discount_pct = 0.10
        occasion_label = "Business Stay (10% Off)"
    elif occ == "auto":
        if nights >= 4:
            discount_pct = 0.10
            occasion_label = "Extended Stay (10% Off)"
        elif ci.weekday() in (4, 5):
            discount_pct = 0.05
            occasion_label = "Weekend Escape (5% Off)"

    discount_amount = round(raw_subtotal * discount_pct)
    taxable_subtotal = max(0, raw_subtotal - discount_amount)
    taxes = round(taxable_subtotal * 0.12)
    total_price = taxable_subtotal + taxes

    return {
        "nights": nights,
        "rawSubtotal": raw_subtotal,
        "discountAmount": discount_amount,
        "occasionLabel": occasion_label,
        "taxes": taxes,
        "total_price": total_price
    }


def serialize_booking(row):
    d = dict(row)
    return d


# ==================== GUEST AUTH ROUTES ====================

@app.route("/api/auth/signup", methods=["POST"])
def auth_signup():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    phone = (data.get("phone") or "").strip()
    password = data.get("password") or ""

    if not name or "@" not in email or len(password) < 6:
        return jsonify({"ok": False, "error": "Enter a valid name, email, and password (6+ chars)."}), 400

    conn = get_db()
    cur = conn.cursor()
    try:
        pw_hash = generate_password_hash(password, method=HASH_METHOD)
        cur.execute(
            "INSERT INTO users (name, email, phone, password_hash, created_at) VALUES (?, ?, ?, ?, ?)",
            (name, email, phone, pw_hash, now_ist().isoformat())
        )
        conn.commit()
        user_obj = {"id": cur.lastrowid, "name": name, "email": email, "phone": phone}
        session.permanent = True
        session["user"] = user_obj
        return jsonify({"ok": True, "user": user_obj}), 201
    except sqlite3.IntegrityError:
        return jsonify({"ok": False, "error": "Email already registered. Please Log In."}), 409
    finally:
        conn.close()


@app.route("/api/auth/login", methods=["POST"])
def auth_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    rate_key = f"user:{request.remote_addr}:{email}"

    if is_rate_limited(rate_key):
        return jsonify({"ok": False, "error": "Too many failed login attempts. Please wait 5 minutes."}), 429

    conn = get_db()
    user = conn.execute(
        "SELECT id, name, email, phone, password_hash FROM users WHERE email = ?",
        (email,)
    ).fetchone()
    conn.close()

    if not user or not check_password_hash(user["password_hash"], password):
        record_failed_login(rate_key)
        return jsonify({"ok": False, "error": "Invalid email or password."}), 401

    clear_login_attempts(rate_key)
    user_obj = {"id": user["id"], "name": user["name"], "email": user["email"], "phone": user["phone"]}
    session.permanent = True
    session["user"] = user_obj
    return jsonify({"ok": True, "user": user_obj}), 200


@app.route("/api/auth/me", methods=["GET"])
def auth_me():
    return jsonify({"ok": True, "user": session.get("user")}), 200


@app.route("/api/auth/logout", methods=["POST"])
def auth_logout():
    session.pop("user", None)
    return jsonify({"ok": True}), 200


# ==================== ROOMS & BOOKING ROUTES ====================

@app.route("/api/rooms", methods=["GET"])
def get_rooms_api():
    check_in = request.args.get("check_in") or (today_ist() + timedelta(days=2)).isoformat()
    check_out = request.args.get("check_out") or (today_ist() + timedelta(days=4)).isoformat()
    occasion = request.args.get("occasion", "auto")

    try:
        ci_d = date.fromisoformat(check_in)
        co_d = date.fromisoformat(check_out)
        if co_d <= ci_d:
            return jsonify({"ok": False, "error": "Check-out date must be after check-in date."}), 400
    except ValueError:
        return jsonify({"ok": False, "error": "Invalid date format. Use YYYY-MM-DD."}), 400

    conn = get_db()
    cur = conn.cursor()
    rows = cur.execute("""
        SELECT rt.*, h.name AS hotel_name, h.city, h.area, h.rating, h.languages
        FROM room_types rt
        JOIN hotels h ON h.id = rt.hotel_id
        ORDER BY rt.id ASC
    """).fetchall()

    rooms = []
    for r in rows:
        d = dict(r)
        d["amenities"] = [a.strip() for a in (r["amenities"] or "").split(",") if a.strip()]
        d["languages"] = [lg.strip() for lg in (r["languages"] or "English,Hindi").split(",") if lg.strip()]
        d["available_rooms"] = count_available_rooms(cur, r["id"], check_in, check_out)
        d.update(calculate_pricing(r["base_rate"], check_in, check_out, occasion))
        rooms.append(d)

    conn.close()
    return jsonify({"ok": True, "check_in": check_in, "check_out": check_out, "rooms": rooms}), 200


@app.route("/api/bookings", methods=["POST"])
def create_booking_api():
    data = request.get_json(silent=True) or {}
    idempotency_key = (data.get("idempotency_key") or str(uuid.uuid4())).strip()
    room_type_id = data.get("room_type_id")
    check_in = (data.get("check_in") or "").strip()
    check_out = (data.get("check_out") or "").strip()
    guest_name = (data.get("guest_name") or "").strip()
    guest_email = (data.get("guest_email") or "").strip().lower()
    guest_phone = (data.get("guest_phone") or "").strip()
    occasion_code = (data.get("occasion_code") or "auto").strip()
    payment_method = (data.get("payment_method") or "Pay at Property").strip()
    special_requests = (data.get("special_requests") or "").strip()
    simulate_fail = bool(data.get("simulate_payment_fail"))

    try:
        guests_count = int(data.get("guests_count", 1))
        ci_d = date.fromisoformat(check_in)
        co_d = date.fromisoformat(check_out)
    except (TypeError, ValueError):
        return jsonify({"ok": False, "error": "Invalid dates or guest count."}), 400

    if co_d <= ci_d or ci_d < today_ist():
        return jsonify({"ok": False, "error": "Stay dates must be in the future with check-out after check-in."}), 400

    if not guest_name or "@" not in guest_email:
        return jsonify({"ok": False, "error": "Please enter a valid guest name and email."}), 400

    if simulate_fail:
        return jsonify({"ok": False, "error": "Payment declined by bank (Test Mode). No room inventory was deducted."}), 402

    conn = get_db()
    cur = conn.cursor()
    try:
        cur.execute("BEGIN IMMEDIATE")

        existing = cur.execute("""
            SELECT b.*, rt.name AS room_name, h.name AS hotel_name, h.city
            FROM bookings b
            JOIN room_types rt ON rt.id = b.room_type_id
            JOIN hotels h ON h.id = rt.hotel_id
            WHERE b.idempotency_key = ?
        """, (idempotency_key,)).fetchone()
        if existing:
            conn.commit()
            return jsonify({"ok": True, "booking": serialize_booking(existing), "duplicate_prevented": True}), 200

        rt = cur.execute("""
            SELECT rt.*, h.name AS hotel_name, h.city
            FROM room_types rt
            JOIN hotels h ON h.id = rt.hotel_id
            WHERE rt.id = ?
        """, (room_type_id,)).fetchone()

        if not rt or guests_count < 1 or guests_count > rt["max_guests"]:
            conn.rollback()
            return jsonify({"ok": False, "error": "Invalid room or guest count exceeds room capacity."}), 400

        if count_available_rooms(cur, room_type_id, check_in, check_out) < 1:
            conn.rollback()
            return jsonify({"ok": False, "error": "Sorry, the last available room was just booked by another guest."}), 409

        pricing = calculate_pricing(rt["base_rate"], check_in, check_out, occasion_code)
        booking_ref = f"RST-{uuid.uuid4().hex[:6].upper()}"
        is_online_paid = payment_method not in ("Pay at Property", "Front Desk Walk-In")
        payment_status = "Paid Online" if is_online_paid else "Due at Check-in"
        transaction_id = f"TXN-{uuid.uuid4().hex[:8].upper()}" if is_online_paid else "PAY-ON-ARRIVAL"

        cur.execute("""
            INSERT INTO bookings (
                booking_ref, idempotency_key, room_type_id, guest_name, guest_email,
                guest_phone, guests_count, check_in, check_out, nights,
                nightly_rate_snapshot, discount_amount_snapshot, occasion_label_snapshot,
                taxes_snapshot, total_amount, status, payment_method, payment_status,
                transaction_id, special_requests, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?, ?, ?, ?, ?)
        """, (
            booking_ref, idempotency_key, room_type_id, guest_name, guest_email,
            guest_phone, guests_count, check_in, check_out, pricing["nights"],
            rt["base_rate"], pricing["discountAmount"], pricing["occasionLabel"],
            pricing["taxes"], pricing["total_price"], payment_method, payment_status,
            transaction_id, special_requests, now_ist().isoformat()
        ))

        created = cur.execute("""
            SELECT b.*, rt.name AS room_name, h.name AS hotel_name, h.city
            FROM bookings b
            JOIN room_types rt ON rt.id = b.room_type_id
            JOIN hotels h ON h.id = rt.hotel_id
            WHERE b.booking_ref = ?
        """, (booking_ref,)).fetchone()

        conn.commit()
        return jsonify({"ok": True, "booking": serialize_booking(created), "booking_ref": booking_ref}), 201
    except Exception as exc:
        conn.rollback()
        return jsonify({"ok": False, "error": str(exc)}), 500
    finally:
        conn.close()


@app.route("/api/bookings/me", methods=["GET"])
def get_my_bookings_api():
    user = session.get("user")
    if not user:
        return jsonify({"ok": False, "error": "Please sign in first."}), 401

    conn = get_db()
    rows = conn.execute("""
        SELECT b.*, rt.name AS room_name, h.name AS hotel_name, h.city
        FROM bookings b
        JOIN room_types rt ON rt.id = b.room_type_id
        JOIN hotels h ON h.id = rt.hotel_id
        WHERE LOWER(b.guest_email) = LOWER(?)
        ORDER BY b.id DESC
    """, (user["email"],)).fetchall()
    conn.close()

    return jsonify({"ok": True, "bookings": [serialize_booking(r) for r in rows]}), 200


@app.route("/api/bookings/lookup", methods=["GET"])
def lookup_booking_api():
    ref = (request.args.get("ref") or "").strip().upper()
    email = (request.args.get("email") or "").strip().lower()
    if not ref or not email:
        return jsonify({"ok": False, "error": "Enter both booking reference and email."}), 400

    conn = get_db()
    row = conn.execute("""
        SELECT b.*, rt.name AS room_name, h.name AS hotel_name, h.city
        FROM bookings b
        JOIN room_types rt ON rt.id = b.room_type_id
        JOIN hotels h ON h.id = rt.hotel_id
        WHERE UPPER(b.booking_ref) = ? AND LOWER(b.guest_email) = ?
    """, (ref, email)).fetchone()
    conn.close()

    if not row:
        return jsonify({"ok": False, "error": "No booking found with that reference and email."}), 404

    return jsonify({"ok": True, "booking": serialize_booking(row)}), 200


@app.route("/api/bookings/<booking_ref>/cancel", methods=["POST"])
def cancel_booking_api(booking_ref):
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or (session.get("user") or {}).get("email") or "").strip().lower()

    conn = get_db()
    cur = conn.cursor()
    row = cur.execute("""
        SELECT b.*, rt.cancellation_hours
        FROM bookings b
        JOIN room_types rt ON rt.id = b.room_type_id
        WHERE UPPER(b.booking_ref) = UPPER(?)
    """, (booking_ref,)).fetchone()

    if not row or row["guest_email"].lower() != email:
        conn.close()
        return jsonify({"ok": False, "error": "Booking not found for this email."}), 404

    if row["status"] == "cancelled":
        conn.close()
        return jsonify({"ok": False, "error": "Booking is already cancelled."}), 400

    if row["status"] in ("checked_in", "completed"):
        conn.close()
        return jsonify({"ok": False, "error": "Checked-in or completed stays cannot be cancelled online."}), 400

    ci_date = date.fromisoformat(row["check_in"])
    checkin_dt = datetime(ci_date.year, ci_date.month, ci_date.day, 14, 0, tzinfo=IST)
    hours_until_checkin = (checkin_dt - now_ist()).total_seconds() / 3600.0
    refund = row["total_amount"] if hours_until_checkin >= row["cancellation_hours"] else round(row["total_amount"] * 0.5)

    cur.execute(
        "UPDATE bookings SET status = 'cancelled', refund_amount = ? WHERE id = ?",
        (refund, row["id"])
    )
    conn.commit()
    conn.close()
    return jsonify({"ok": True, "booking_ref": row["booking_ref"], "refund_amount": refund}), 200


# ==================== RECEPTIONIST (STAFF) ROUTES ====================

@app.route("/api/staff/login", methods=["POST"])
def staff_login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    rate_key = f"staff:{request.remote_addr}:{email}"

    if is_rate_limited(rate_key):
        return jsonify({"ok": False, "error": "Too many failed staff login attempts. Wait 5 minutes."}), 429

    staff = STAFF_CREDENTIALS.get(email)
    if not staff or not check_password_hash(staff["password_hash"], password):
        record_failed_login(rate_key)
        return jsonify({"ok": False, "error": "Invalid staff email or password."}), 401

    clear_login_attempts(rate_key)
    staff_obj = {"email": email, "name": staff["name"], "role": staff["role"]}
    session.permanent = True
    session["staff"] = staff_obj
    return jsonify({"ok": True, "staff": staff_obj}), 200


@app.route("/api/staff/me", methods=["GET"])
def staff_me():
    return jsonify({"ok": True, "authenticated": bool(session.get("staff")), "staff": session.get("staff")}), 200


@app.route("/api/staff/logout", methods=["POST"])
def staff_logout():
    session.pop("staff", None)
    return jsonify({"ok": True}), 200


@app.route("/api/staff/dashboard", methods=["GET"])
@staff_required
def staff_dashboard():
    check_in = request.args.get("check_in") or today_ist().isoformat()
    check_out = request.args.get("check_out") or (today_ist() + timedelta(days=1)).isoformat()
    status_filter = request.args.get("status", "all")
    date_filter = request.args.get("date", "")
    search_q = (request.args.get("q") or "").strip().lower()

    try:
        ci_d = date.fromisoformat(check_in)
        co_d = date.fromisoformat(check_out)
        if co_d <= ci_d:
            check_out = (ci_d + timedelta(days=1)).isoformat()
    except ValueError:
        check_in = today_ist().isoformat()
        check_out = (today_ist() + timedelta(days=1)).isoformat()

    conn = get_db()
    cur = conn.cursor()

    rt_rows = cur.execute("""
        SELECT rt.*, h.name AS hotel_name, h.city
        FROM room_types rt
        JOIN hotels h ON h.id = rt.hotel_id
        ORDER BY rt.id ASC
    """).fetchall()

    room_types = []
    for rt in rt_rows:
        d = dict(rt)
        d["available_rooms"] = count_available_rooms(cur, rt["id"], check_in, check_out)
        room_types.append(d)

    query = """
        SELECT b.*, rt.name AS room_name, h.name AS hotel_name, h.city
        FROM bookings b
        JOIN room_types rt ON rt.id = b.room_type_id
        JOIN hotels h ON h.id = rt.hotel_id
        WHERE 1=1
    """
    params = []
    if status_filter and status_filter != "all":
        query += " AND b.status = ?"
        params.append(status_filter)
    if date_filter:
        query += " AND b.check_in <= ? AND b.check_out > ?"
        params.extend([date_filter, date_filter])
    query += " ORDER BY b.id DESC"

    booking_rows = cur.execute(query, params).fetchall()
    bookings = [serialize_booking(b) for b in booking_rows]

    if search_q:
        bookings = [
            b for b in bookings
            if search_q in f"{b['booking_ref']} {b['guest_name']} {b['guest_email']} {b['guest_phone']} {b['hotel_name']} {b['room_name']} {b['assigned_room_no']}".lower()
        ]

    today_str = today_ist().isoformat()
    today_checkins = cur.execute(
        "SELECT COUNT(*) FROM bookings WHERE check_in = ? AND status IN ('confirmed', 'pending', 'checked_in')",
        (today_str,)
    ).fetchone()[0]
    today_checkouts = cur.execute(
        "SELECT COUNT(*) FROM bookings WHERE check_out = ? AND status IN ('confirmed', 'checked_in')",
        (today_str,)
    ).fetchone()[0]

    conn.close()

    return jsonify({
        "ok": True,
        "check_in": check_in,
        "check_out": check_out,
        "today_checkins": today_checkins,
        "today_checkouts": today_checkouts,
        "room_types": room_types,
        "bookings": bookings
    }), 200


@app.route("/api/staff/room-types/<int:rt_id>", methods=["PUT"])
@staff_required
def staff_update_room_type(rt_id):
    data = request.get_json(silent=True) or {}
    try:
        base_rate = int(data.get("base_rate", 0))
        total_inventory = int(data.get("total_inventory", 0))
    except (TypeError, ValueError):
        return jsonify({"ok": False, "error": "Invalid numeric values."}), 400

    if base_rate < 500 or total_inventory < 1 or total_inventory > 50:
        return jsonify({"ok": False, "error": "Rate must be >= 500 and inventory between 1 and 50."}), 400

    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "UPDATE room_types SET base_rate = ?, total_inventory = ? WHERE id = ?",
        (base_rate, total_inventory, rt_id)
    )
    conn.commit()
    conn.close()
    return jsonify({"ok": True}), 200


@app.route("/api/staff/bookings/<int:booking_id>", methods=["PATCH"])
@staff_required
def staff_update_booking(booking_id):
    data = request.get_json(silent=True) or {}
    status = data.get("status")
    assigned_room_no = data.get("assigned_room_no")

    conn = get_db()
    cur = conn.cursor()
    row = cur.execute("SELECT * FROM bookings WHERE id = ?", (booking_id,)).fetchone()
    if not row:
        conn.close()
        return jsonify({"ok": False, "error": "Booking not found."}), 404

    valid_statuses = ("confirmed", "pending", "checked_in", "completed", "cancelled")
    new_status = status if status in valid_statuses else row["status"]
    new_room = assigned_room_no.strip() if isinstance(assigned_room_no, str) and assigned_room_no.strip() else (
        "Unassigned" if assigned_room_no is not None else row["assigned_room_no"]
    )
    refund = row["refund_amount"]
    if new_status == "cancelled" and not refund:
        refund = row["total_amount"]

    cur.execute(
        "UPDATE bookings SET status = ?, assigned_room_no = ?, refund_amount = ? WHERE id = ?",
        (new_status, new_room, refund, booking_id)
    )
    conn.commit()
    conn.close()
    return jsonify({"ok": True, "booking_ref": row["booking_ref"]}), 200


# ==================== QA / DEMO UTILITY ROUTES ====================

@app.route("/api/qa/cleanup", methods=["POST"])
def qa_cleanup():
    data = request.get_json(silent=True) or {}
    key = (data.get("idempotency_key") or "").strip()
    if not key.startswith("qa-"):
        return jsonify({"ok": False, "error": "Only QA keys can be cleaned up."}), 400
    conn = get_db()
    conn.execute("DELETE FROM bookings WHERE idempotency_key = ?", (key,))
    conn.commit()
    conn.close()
    return jsonify({"ok": True}), 200


@app.route("/api/admin/reset", methods=["POST"])
@staff_required
def reset_database():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("DELETE FROM bookings")
    cur.execute("DELETE FROM room_types")
    cur.execute("DELETE FROM hotels")
    cur.execute("DELETE FROM sqlite_sequence WHERE name IN ('bookings', 'room_types', 'hotels')")
    seed_initial_data(cur)
    conn.commit()
    conn.close()
    return jsonify({"ok": True}), 200


# ==================== PAGE ROUTES ====================

@app.route("/")
def index():
    return send_from_directory("static", "index.html")


@app.route("/staff")
@app.route("/reception")
def staff_portal():
    return send_from_directory("static", "staff.html")


# Initialize database on module import so Gunicorn/Render/Railway work cleanly
init_db()

if __name__ == "__main__":
    app.run(debug=False, port=int(os.environ.get("PORT", 5001)))