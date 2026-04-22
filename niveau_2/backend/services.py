from models import VisibilityModel


class VisibilityService:

    @staticmethod
    def save_visibility(data):
        VisibilityModel.insert(data)

    @staticmethod
    def get_results():
        return VisibilityModel.get_results()

    @staticmethod
    def get_stats():
        return VisibilityModel.get_stats()

    @staticmethod
    def get_content_stats():
        return VisibilityModel.get_content_stats()

    @staticmethod
    def get_page_stats():
        return VisibilityModel.get_page_stats()

    @staticmethod
    def get_analytics():
        return VisibilityModel.get_analytics()
