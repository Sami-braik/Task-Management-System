from django.db.models import Q

from ..models import Task
from ...users.models import User


class TaskRepository:

    @staticmethod
    def get_task_by_id(task_id):
        return Task.objects.filter(id=task_id).first()

    @staticmethod
    def create_task(**data):
        return Task.objects.create(**data)

    @staticmethod
    def update_task(task, **data):
        for field, value in data.items():
            setattr(task, field, value)

        task.save()
        return task


    @staticmethod
    def get_tasks_assigned_to(user , ordering="-created_at"):
        return Task.objects.filter(assigned_to = user).order_by(ordering)

    @staticmethod
    def get_tasks_for_team_leader(
        team_leader,
        ordering="-created_at",
    ):
        assigned_tasks = Task.objects.filter(
            assigned_to__team_leader=team_leader,
        )

        pending_created_tasks = Task.objects.filter(
            created_by__team_leader=team_leader,
            approval_status=Task.ApprovalStatus.PENDING,
        )

        return assigned_tasks.union(
            pending_created_tasks,
        ).order_by(ordering)

    @staticmethod
    def get_all_tasks(ordering="-created_at"):
        return Task.objects.all().order_by(ordering)

    @staticmethod
    def get_pending_tasks_for_manager(ordering="-created_at"):
        return Task.objects.filter(
            approval_status=Task.ApprovalStatus.PENDING,
            created_by__role=User.Role.TEAM_LEADER,
        ).order_by(ordering)

    @staticmethod
    def get_pending_tasks_for_team_leader(
        team_leader,
        ordering="-created_at",
    ):
        return Task.objects.filter(
            approval_status=Task.ApprovalStatus.PENDING,
            created_by__role=User.Role.DEVELOPER,
            created_by__team_leader=team_leader,
        ).order_by(ordering)

    @staticmethod
    def get_tasks_for_user(user, ordering="-created_at"):
        assigned_tasks = Task.objects.filter(assigned_to=user)
        # Tasks the user is still the de-facto owner of: self-proposed
        # tasks awaiting approval (assigned_to is null) or already
        # approved onto themself. Excludes tasks they created but handed
        # off to someone else (e.g. a Team Leader's or Manager's tasks
        # assigned out to their reports).
        own_proposals = Task.objects.filter(created_by=user).filter(
            Q(assigned_to__isnull=True) | Q(assigned_to=user)
        )
        return assigned_tasks.union(own_proposals).order_by(ordering)
    @staticmethod
    def save_task(task):
        task.save()
        return task

    @staticmethod
    def delete_task(task):
        task.delete()