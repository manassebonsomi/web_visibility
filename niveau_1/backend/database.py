import sqlite3

def init_db():
    conn = sqlite3.connect("database/visibility.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS visibility_data(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content_id TEXT,
            visibility REAL,
            timestamp INTEGER
        )
        """)

    conn.commit()
    conn.close()
