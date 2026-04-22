# 📊 Web Visibility Tracking API

API de tracking et d’analyse de visibilité des contenus web développée avec Flask + SQLite.

Ce projet permet de suivre la visibilité des contenus, analyser le comportement des utilisateurs et générer des statistiques globales et par contenu/page.

---

# 🚀 Technologies utilisées

- Python 3
- Flask
- SQLite
- Flask-CORS
- datetime

---

# Architecture du projet

backend/
│
├── app.py              # Point d'entrée Flask (routes API)
├── services.py         # Logique métier
├── models.py           # Accès base de données (SQL)
├── database.py         # Connexion DB + initialisation
│
└── database/
    └── visibility.db   # Base de données SQLite

backend/
│
├── app.py              # Point d'entrée Flask (routes API)
├── services.py         # Logique métier
├── models.py           # Accès base de données (SQL)
├── database.py         # Connexion DB + initialisation
│
└── database/
    └── visibility.db 
---

# Installation

## Installer les dépendances

pip install flask flask-cors

---

## Lancer le serveur

python app.py

Le serveur tourne sur :
http://127.0.0.1:5000


## POST /track

Enregistre une nouvelle donnée de visibilité.

### Body JSON :

{
  "content_id": "article_1",
  "visibility": 0.85,
  "start_time": 1710000000,
  "end_time": 1710000100,
  "duration": 100,
  "device": "desktop",
  "screen_size": "1920x1080",
  "user_agent": "Chrome",
  "page_url": "127.0.0.1:5000/",
  "page_path": "/article",
  "timestamp": 1710000100000
}

### Response :

{
  "status": "OK"
}

---

## GET /results

Retourne toutes les données enregistrées.

---

##  GET /stats

Retourne les statistiques globales.

### Exemple :

{
  "total_views": 120,
  "avg_visibility": 0.72,
  "avg_duration": 45.6
}

---

## GET /content-stats

Statistiques regroupées par contenu.

### Exemple :

[
  {
    "content_id": "article_1",
    "views": 50,
    "avg_visibility": 0.8,
    "avg_duration": 60
  }
]

---

## GET /page-stats

Statistiques regroupées par page.

### Exemple :

[
  {
    "page_path": "/home",
    "views": 30,
    "avg_duration": 20
  }
]

---

## GET /analytics

Retourne un résumé global :

- statistiques par contenu
- statistiques par device
- durée moyenne

---

# Fonctionnement du système

1. Le frontend envoie les données via /track
2. Les données sont stockées dans SQLite
3. L’API calcule les statistiques
4. Les endpoints renvoient des résultats JSON

---

# 🛡️ Sécurité

- Requêtes SQL paramétrées (anti-injection SQL)
- Validation des données côté backend
- Gestion des erreurs serveur
- CORS activé

---



---

# Auteur

Projet développé par Manassé Bonsomi
