from rest_framework.permissions import BasePermission

from ..models import User


class IsDeveloper(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == User.Role.DEVELOPER
        )