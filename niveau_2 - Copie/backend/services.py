from models import VisibilityModel

class VisibilityService:

    @staticmethod
    def save_visibility(data):
        VisibilityModel.insert(data)

    @staticmethod
    def get_statistics():
        rows = VisibilityModel.get_all()

        total = len(rows)

        if total == 0:
            return {"total": 0, "avg_visibility": 0}

        avg = sum([row["visibility"] for row in rows]) / total

        return {
            "total": total,
            "avg_visibility": round(avg, 2)
        }