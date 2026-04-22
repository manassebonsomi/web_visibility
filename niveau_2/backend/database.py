# Initialisation de la base de données SQLite
import sqlite3
import os

DB_PATH = "database/visibility.db"


def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():

    try:
        # Vérifie que le dossier existe (sinon le crée)
        os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

        # Connexion sécuriséeer
        with sqlite3.connect(DB_PATH) as conn:

            cursor = conn.cursor()
            # Création de la table si elle n'existe pas
            cursor.execute("""
            CREATE TABLE IF NOT EXISTS visibility_data(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                content_id TEXT,
                visibility REAL,
                start_time INTEGER,
                end_time INTEGER,
                duration REAL,
                device TEXT,
                screen_size TEXT,
                user_agent TEXT,
                page_url TEXT,
                page_path TEXT,
                timestamp INTEGER
            )
            """)
            print(" Base de données initialisée avec succès")

    except sqlite3.Error as e:
        print("Erreur SQLite :", e)
    except Exception as e:
        print("Erreur générale :", e)