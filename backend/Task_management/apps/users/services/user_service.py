from rest_framework.exceptions import (
    NotFound,
    PermissionDenied,
    ValidationError,
)

from ..models import User
from ..repositories import UserRepository


class UserService:

    @staticmethod
    def ensure_manager(user):
        if user.role != User.Role.MANAGER:
            raise PermissionDenied(
                "Only Managers can perform this operation."
            )

    @staticmethod
    def validate_user_data(employee=None, **data):
        role = data.get(
            "role",
            employee.role if employee else None,
        )

        team_leader = data.get(
            "team_leader",
            employee.team_leader if employee else None,
        )

        allowed_roles = [
            User.Role.DEVELOPER,
            User.Role.TEAM_LEADER,
        ]

        if role not in allowed_roles:
            raise ValidationError({
                "role": (
                    "A Manager can create or update only "
                    "Developers or Team Leaders."
                )
            })

        if employee is not None and team_leader == employee:
            raise ValidationError({
                "team_leader": (
                    "An employee cannot be their own "
                    "Team Leader."
                )
            })

        if role == User.Role.TEAM_LEADER:
            if team_leader is None:
                raise ValidationError({
                    "team_leader": (
                        "A Team Leader must have "
                        "a Manager as their leader."
                    )
                })

            if team_leader.role != User.Role.MANAGER:
                raise ValidationError({
                    "team_leader": (
                        "The selected leader must have "
                        "the MANAGER role."
                    )
                })

        if role == User.Role.DEVELOPER:
            if team_leader is None:
                raise ValidationError({
                    "team_leader": (
                        "A Developer must have "
                        "a Team Leader as their leader."
                    )
                })

            if team_leader.role != User.Role.TEAM_LEADER:
                raise ValidationError({
                    "team_leader": (
                        "The selected user must have "
                        "the TEAM_LEADER role."
                    )
                })

    @staticmethod
    def create_employee(current_user, **data):
        UserService.ensure_manager(current_user)
        UserService.validate_user_data(**data)

        return UserRepository.create_employee(**data)

    @staticmethod
    def create_manager(**data):
        data["role"] = User.Role.MANAGER
        data["team_leader"] = None

        return UserRepository.create_employee(**data)

    @staticmethod
    def update_employee(
        current_user,
        employee,
        **data,
    ):
        UserService.ensure_manager(current_user)

        UserService.validate_user_data(
            employee=employee,
            **data,
        )

        return UserRepository.update_employee(
            employee,
            **data,
        )

    @staticmethod
    def deactivate_employee(
        current_user,
        employee,
    ):
        UserService.ensure_manager(current_user)

        if current_user == employee:
            raise ValidationError(
                "A Manager cannot deactivate their own account."
            )

        return UserRepository.deactivate_employee(employee)

    @staticmethod
    def get_employee_by_username(username):
        return UserRepository.get_employee_by_username(
            username
        )

    @staticmethod
    def get_employee_by_id(employee_id):
        employee = UserRepository.get_employee_by_id(
            employee_id
        )

        if employee is None:
            raise NotFound("Employee was not found.")

        return employee

    @staticmethod
    def get_employee_for_viewer(current_user, employee_id):
        employee = UserService.get_employee_by_id(employee_id)

        if current_user.role == User.Role.MANAGER:
            return employee

        if (
            current_user.role == User.Role.TEAM_LEADER
            and employee.role == User.Role.DEVELOPER
            and employee.team_leader_id == current_user.id
        ):
            return employee

        raise PermissionDenied(
            "You do not have permission to view this employee."
        )

    @staticmethod
    def get_employee_by_email(email):
        return UserRepository.get_employee_by_email(email)

    @staticmethod
    def get_all_employees(
        current_user,
        ordering="username",
    ):
        UserService.ensure_manager(current_user)

        return UserRepository.get_all_employees(
            ordering=ordering,
        )

    @staticmethod
    def get_team_leaders(ordering="username"):
        return UserRepository.get_team_leaders(
            ordering=ordering,
        )

    @staticmethod
    def get_managers(current_user, ordering="username"):
        UserService.ensure_manager(current_user)

        return UserRepository.get_managers(
            ordering=ordering,
        )

    @staticmethod
    def get_employees_by_team_leader(
        team_leader,
        ordering="username",
    ):
        if team_leader.role != User.Role.TEAM_LEADER:
            raise PermissionDenied(
                "Only Team Leaders can perform this operation."
            )

        return UserRepository.get_employees_by_team_leader(
            team_leader=team_leader,
            ordering=ordering,
        )

    @staticmethod
    def email_exists(email):
        return UserRepository.email_exists(email)