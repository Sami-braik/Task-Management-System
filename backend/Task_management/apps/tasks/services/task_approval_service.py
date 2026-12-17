from django.utils import timezone
from rest_framework.exceptions import (
    PermissionDenied,
    ValidationError,
)

from ...users.models import User
from ..models import Task
from ..repositories import TaskRepository


class TaskApprovalService:

    @staticmethod
    def update_approval_status(
        current_user,
        task,
        new_approval_status,
    ):
        if (
            task.approval_status
            != Task.ApprovalStatus.PENDING
        ):
            raise ValidationError({
                "approval_status": (
                    "Only pending tasks can be reviewed."
                )
            })

        creator = task.created_by

        if creator.role == User.Role.DEVELOPER:
            if current_user != creator.team_leader:
                raise PermissionDenied(
                    "Only the Developer's Team Leader "
                    "can review this task."
                )
        elif creator.role == User.Role.TEAM_LEADER:
            if current_user.role != User.Role.MANAGER:
                raise PermissionDenied(
                    "Only a Manager can review this task."
                )
        else:
            raise ValidationError({
                "created_by": (
                    "This task creator is not supported."
                )
            })
        update_data = {
            "approval_status": new_approval_status,
            "approved_by": current_user,
            "approved_at": timezone.now(),
            "assigned_to" : creator if new_approval_status == Task.ApprovalStatus.APPROVED else None
        }
        return TaskRepository.update_task(
            task,
            **update_data,
        )