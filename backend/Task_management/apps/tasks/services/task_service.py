from django.utils import timezone
from rest_framework.exceptions import (
    NotFound,
    PermissionDenied,
    ValidationError,
)

from ...users.models import User
from ..models import Task
from ..repositories import TaskRepository


class TaskService:

    @staticmethod
    def get_task_by_id(task_id):
        task = TaskRepository.get_task_by_id(task_id)

        if task is None:
            raise NotFound("Task was not found.")

        return task

    @staticmethod
    def create_task(current_user, **data):
        allowed_roles = [
            User.Role.MANAGER,
            User.Role.TEAM_LEADER,
        ]

        if current_user.role not in allowed_roles:
            raise PermissionDenied(
                "Only Managers and Team Leaders "
                "can assign tasks."
            )

        assigned_to = data.get("assigned_to")

        if assigned_to is None:
            raise ValidationError({
                "assigned_to": "This field is required."
            })

        if not assigned_to.is_active:
            raise ValidationError({
                "assigned_to": (
                    "The assigned employee is inactive."
                )
            })

        if current_user.role == User.Role.MANAGER:
            if assigned_to.role not in (
                User.Role.TEAM_LEADER,
                User.Role.DEVELOPER,
            ):
                raise ValidationError({
                    "assigned_to": (
                        "Managers can only assign tasks "
                        "to Team Leaders or Developers."
                    )
                })

        elif current_user.role == User.Role.TEAM_LEADER:
            if assigned_to.role != User.Role.DEVELOPER:
                raise ValidationError({
                    "assigned_to": (
                        "Team Leaders can only assign tasks "
                        "to Developers."
                    )
                })

            if assigned_to.team_leader_id != current_user.id:
                raise PermissionDenied(
                    "You can only assign tasks "
                    "to your Developers."
                )

        data["created_by"] = current_user
        data["status"] = Task.Status.TODO
        data["approval_status"] = (
            Task.ApprovalStatus.APPROVED
        )
        data["approved_by"] = current_user
        data["approved_at"] = timezone.now()

        return TaskRepository.create_task(**data)

    @staticmethod
    def create_pending_task(current_user, **data):
        allowed_roles = [
            User.Role.DEVELOPER,
            User.Role.TEAM_LEADER,
        ]

        if current_user.role not in allowed_roles:
            raise PermissionDenied(
                "Only Developers and Team Leaders "
                "can create pending tasks."
            )

        if (
            current_user.role == User.Role.DEVELOPER
            and current_user.team_leader is None
        ):
            raise ValidationError({
                "team_leader": (
                    "The Developer does not have "
                    "a Team Leader."
                )
            })

        data["created_by"] = current_user
        data["assigned_to"] = None
        data["status"] = Task.Status.TODO
        data["approval_status"] = (
            Task.ApprovalStatus.PENDING
        )
        data["approved_by"] = None
        data["approved_at"] = None

        return TaskRepository.create_task(**data)

    @staticmethod
    def create_personal_task(current_user, **data):
        if current_user.role != User.Role.MANAGER:
            raise PermissionDenied(
                "Only Managers can create personal tasks."
            )

        data["created_by"] = current_user
        data["assigned_to"] = current_user
        data["status"] = Task.Status.TODO
        data["approval_status"] = (
            Task.ApprovalStatus.APPROVED
        )
        data["approved_by"] = current_user
        data["approved_at"] = timezone.now()

        return TaskRepository.create_task(**data)

    @staticmethod
    def update_task(task, **data):
        return TaskRepository.update_task(
            task,
            **data,
        )

    @staticmethod
    def update_task_status(
        current_user,
        task,
        new_status,
    ):
        allowed_roles = [
            User.Role.DEVELOPER,
            User.Role.TEAM_LEADER,
            User.Role.MANAGER,
        ]

        if current_user.role not in allowed_roles:
            raise PermissionDenied(
                "Only Developers, Team Leaders and Managers "
                "can update task status."
            )

        if task.assigned_to != current_user:
            raise PermissionDenied(
                "You can only update your assigned tasks."
            )

        if (
            task.approval_status
            != Task.ApprovalStatus.APPROVED
        ):
            raise ValidationError({
                "status": (
                    "Only approved tasks can have "
                    "their status updated."
                )
            })

        allowed_transitions = {
            Task.Status.TODO: [
                Task.Status.IN_PROGRESS,
            ],
            Task.Status.IN_PROGRESS: [
                Task.Status.READY_FOR_TEST,
            ],
            Task.Status.READY_FOR_TEST: [
                Task.Status.IN_PROGRESS,
                Task.Status.COMPLETED,
            ],
            Task.Status.COMPLETED: [],
        }

        allowed_statuses = allowed_transitions.get(
            task.status,
            [],
        )

        if new_status not in allowed_statuses:
            raise ValidationError({
                "status": (
                    f"Cannot change status from "
                    f"{task.status} to {new_status}."
                )
            })

        return TaskRepository.update_task(
            task,
            status=new_status,
        )

    @staticmethod
    def get_my_tasks(
        user,
        ordering="-created_at",
    ):
        allowed_roles = [
            User.Role.DEVELOPER,
            User.Role.TEAM_LEADER,
            User.Role.MANAGER,
        ]

        if user.role not in allowed_roles:
            raise PermissionDenied(
                "Only Developers, Team Leaders and Managers "
                "can access their tasks."
            )

        return TaskRepository.get_tasks_for_user(
            user=user,
            ordering=ordering,
        )

    @staticmethod
    def get_my_team_tasks(
        user,
        ordering="-created_at",
    ):
        if user.role != User.Role.TEAM_LEADER:
            raise PermissionDenied(
                "Only Team Leaders can access team tasks."
            )

        return TaskRepository.get_tasks_for_team_leader(
            team_leader=user,
            ordering=ordering,
        )

    @staticmethod
    def get_employee_tasks(
        current_user,
        employee,
        ordering="-created_at",
    ):
        is_manager = current_user.role == User.Role.MANAGER
        is_own_developer = (
            current_user.role == User.Role.TEAM_LEADER
            and employee.role == User.Role.DEVELOPER
            and employee.team_leader_id == current_user.id
        )

        if not (is_manager or is_own_developer):
            raise PermissionDenied(
                "You do not have permission to view this employee's tasks."
            )

        return TaskRepository.get_tasks_for_user(
            user=employee,
            ordering=ordering,
        )

    @staticmethod
    def get_all_tasks(
        current_user,
        ordering="-created_at",
    ):
        if current_user.role != User.Role.MANAGER:
            raise PermissionDenied(
                "Only Managers can view all tasks."
            )

        return TaskRepository.get_all_tasks(
            ordering=ordering,
        )

    @staticmethod
    def get_pending_approvals(
        current_user,
        ordering="-created_at",
    ):
        if current_user.role == User.Role.MANAGER:
            return TaskRepository.get_pending_tasks_for_manager(
                ordering=ordering,
            )

        if current_user.role == User.Role.TEAM_LEADER:
            return TaskRepository.get_pending_tasks_for_team_leader(
                team_leader=current_user,
                ordering=ordering,
            )

        raise PermissionDenied(
            "Only Managers and Team Leaders "
            "can view pending approvals."
        )

    @staticmethod
    def check_task_visibility(current_user, task):
        if current_user.role == User.Role.MANAGER:
            return

        if task.created_by_id == current_user.id:
            return

        if task.assigned_to_id == current_user.id:
            return

        if current_user.role == User.Role.TEAM_LEADER:
            if task.created_by.team_leader_id == current_user.id:
                return

            if (
                task.assigned_to is not None
                and task.assigned_to.team_leader_id
                == current_user.id
            ):
                return

        raise PermissionDenied(
            "You do not have access to this task."
        )

    @staticmethod
    def update_task_details(current_user, task, **data):
        if task.status == Task.Status.COMPLETED:
            raise ValidationError(
                "A completed task cannot be modified."
            )

        is_owner_teamleader = (
            current_user.role == User.Role.TEAM_LEADER
            and (
                task.created_by_id == current_user.id
                or (
                    task.assigned_to is not None
                    and task.assigned_to.team_leader_id
                    == current_user.id
                )
                or task.created_by.team_leader_id
                == current_user.id
            )
        )

        if (
            current_user.role != User.Role.MANAGER
            and not is_owner_teamleader
        ):
            raise PermissionDenied(
                "You do not have access to modify this task."
            )

        assigned_to = data.get("assigned_to")

        if assigned_to is not None:
            if not assigned_to.is_active:
                raise ValidationError({
                    "assigned_to": (
                        "The assigned employee is inactive."
                    )
                })

            if (
                current_user.role == User.Role.MANAGER
                and assigned_to.role not in (
                    User.Role.TEAM_LEADER,
                    User.Role.DEVELOPER,
                )
            ):
                raise ValidationError({
                    "assigned_to": (
                        "Managers can only assign tasks "
                        "to Team Leaders or Developers."
                    )
                })

            if (
                current_user.role == User.Role.TEAM_LEADER
                and (
                    assigned_to.role != User.Role.DEVELOPER
                    or assigned_to.team_leader_id
                    != current_user.id
                )
            ):
                raise ValidationError({
                    "assigned_to": (
                        "Team Leaders can only assign tasks "
                        "to their own Developers."
                    )
                })

        return TaskRepository.update_task(task, **data)

    @staticmethod
    def save_task(task):
        return TaskRepository.save_task(task)

    @staticmethod
    def delete_task(current_user, task):
        if current_user.role == User.Role.MANAGER:
            return TaskRepository.delete_task(task)

        allowed_roles = [
            User.Role.DEVELOPER,
            User.Role.TEAM_LEADER,
        ]

        if current_user.role not in allowed_roles:
            raise PermissionDenied(
                "You do not have permission to delete tasks."
            )

        if task.created_by_id != current_user.id:
            raise PermissionDenied(
                "You can only delete tasks you created."
            )

        return TaskRepository.delete_task(task)