from flask import Flask, jsonify, request
import sqlite3
from flask_cors import CORS
from database import init_db
from services import VisibilityService

app = Flask(__name__)
CORS(app)

DB_PATH = "database/visibility.db"


@app.route("/track", methods=["POST"])
def track():
    data = request.json
    VisibilityService.save_visibility(data)

    return jsonify({"status": "OK"})


@app.route("/results", methods=["GET"])
def results():
    return jsonify(VisibilityService.get_results())


@app.route("/stats", methods=["GET"])
def stats():
    return VisibilityService.get_stats()


@app.route("/content-stats", methods=["GET"])
def content_stats():
    return VisibilityService.get_content_stats()


@app.route("/page-stats")
def page_stats():
    return VisibilityService.get_page_stats()


@app.route("/analytics", methods=["GET"])
def analytics():
    return VisibilityService.get_analytics()


if __name__ == "__main__":
    init_db()
    app.run(debug=True)
