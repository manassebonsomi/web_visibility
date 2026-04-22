class VisibilityModel:
    @staticmethod
    def insert(data):
        db = get_db()
        db.execute("""
        INSERT INTO visibility(content_id, visibility, timestamp)
        VALUES (?, ?, ?)
        """, (data["content_id"], data["visibility"], data["timestamp"]))
        db.commit()

    @staticmethod
    def get_all():
        db = get_db()
        return db.execute("SELECT * FROM visibility").fetchall()