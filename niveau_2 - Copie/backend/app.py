from flask import Flask, request, jsonify
import sqlite3
from flask_cors import CORS
from datetime import datetime
from database import init_db
from services import VisibilityService

app = Flask(__name__)
CORS(app)

DB_PATH = "database/visibility.db"


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


@app.route("/track", methods=["POST"])
def track():

    data = request.json

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO visibility_data(
        content_id, visibility, start_time, end_time, duration,
        device, screen_size, user_agent, page_url, page_path, timestamp
    )
    VALUES(?,?,?,?,?,?,?,?,?,?,?)
    """, (
        data["content_id"],
        data["visibility"],
        data["start_time"],
        data["end_time"],
        data["duration"],
        data["device"],
        data["screen_size"],
        data["user_agent"],
        data["page_url"],
        data["page_path"],
        data["timestamp"]
    ))

    conn.commit()
    conn.close()

    return jsonify({"status":"OK"})


@app.route("/results", methods=["GET"])
def results():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM visibility_data")
    data = cursor.fetchall()

    conn.close()

    result = []

    for row in data:
        ts = row["timestamp"]

        # sécuriser timestamp (ms)
        try:
            ts = int(ts)

            # convertir en datetime
            date = datetime.fromtimestamp(ts / 1000)

            formatted_date = date.isoformat()
        except:
            formatted_date = None

        result.append({
            "id": row["id"],
            "content_id": row["content_id"],
            "visibility": row["visibility"],
            "duration": row["duration"],
            "device": row["device"],
            "screen_size": row["screen_size"],
            "user_agent": row["user_agent"],
            "page_path": row["page_path"],
            "timestamp": formatted_date
        })

    return jsonify(result)


@app.route("/stats", methods=["GET"])
def stats():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM visibility_data")
    data = cursor.fetchall()

    total = len(data)

    conn.close()

    if total == 0:
        return {"total": 0, "avg_visibility": 0, "avg_duration": 0}

    avg_visibility = sum(row["visibility"] for row in data) / total
    avg_duration = sum(row["duration"] for row in data) / total

    return {
        "total_views": total,
        "avg_visibility": round(avg_visibility, 2),
        "avg_duration": round(avg_duration, 2)
    }


@app.route("/content-stats", methods=["GET"])
def content_stats():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT content_id,
           COUNT(*) as views,
           AVG(visibility) as avg_visibility,
           AVG(duration) as avg_duration
    FROM visibility_data
    GROUP BY content_id
    """)

    data = cursor.fetchall()
    conn.close()

    return jsonify([dict(row) for row in data])


@app.route("/page-stats")
def page_stats():
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT page_path,
           COUNT(*) as views,
           AVG(duration) as avg_duration
    FROM visibility_data
    GROUP BY page_path
    """)

    rows = cursor.fetchall()
    conn.close()

    return jsonify([dict(r) for r in rows])


@app.route("/analytics", methods=["GET"])
def analytics():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Par contenu
    cursor.execute("""
    SELECT content_id, COUNT(*) as views
    FROM visibility_data
    GROUP BY content_id
    """)
    content = cursor.fetchall()

    # Par device
    cursor.execute("""
    SELECT device, COUNT(*) as total
    FROM visibility_data
    GROUP BY device
    """)
    devices = cursor.fetchall()

    # Durée moyenne par contenu
    cursor.execute("""
    SELECT content_id, AVG(duration) as avg_duration
    FROM visibility_data
    GROUP BY content_id
    """)
    duration = cursor.fetchall()

    conn.close()

    return jsonify({
        "content": [dict(r) for r in content],
        "devices": [dict(r) for r in devices],
        "duration": [dict(r) for r in duration]
    })


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
