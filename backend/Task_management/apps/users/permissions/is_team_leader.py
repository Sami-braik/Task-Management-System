from rest_framework.permissions import BasePermission

from ..models import User


class IsTeamLeader(BasePermission):
    message = "Only team leader can perform this action."

    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.role == User.Role.TEAM_LEADER
        )