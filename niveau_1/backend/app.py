from flask import Flask, request, jsonify
import sqlite3
from flask_cors import CORS
from datetime import datetime
from database import init_db

app = Flask(__name__)
CORS(app)


@app.route("/track", methods=["POST"])
def track():
    data = request.json

    content_id = data["content_id"]
    visibility = data["visibility"]
    timestamp = data["timestamp"]

    conn = sqlite3.connect("database/visibility.db")
    cursor = conn.cursor()

    cursor.execute("""

    INSERT INTO visibility_data(content_id,visibility,timestamp)

    VALUES(?,?,?)

    """, (content_id, visibility, timestamp))

    conn.commit()
    conn.close()

    return jsonify({"status": "ok"})


@app.route("/results")
def results():
    conn = sqlite3.connect("database/visibility.db")
    conn.row_factory = sqlite3.Row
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

            formatted_date = date.isoformat()  # format propre ISO
        except:
            formatted_date = None

        result.append({
            "id": row["id"],
            "content_id": row["content_id"],
            "visibility": row["visibility"],
            "timestamp": formatted_date
        })

    return jsonify(result)


@app.route("/stats")
def stats():
    conn = sqlite3.connect("database/visibility.db")
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM visibility_data")
    data = cursor.fetchall()

    total = len(data)

    conn.close()

    if total == 0:
        return {"total": 0, "avg_visibility": 0}

    avg = sum([row["visibility"] for row in data]) / total

    return {
        "total": total,
        "avg_visibility": round(avg, 2)
    }


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
