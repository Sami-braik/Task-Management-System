from django.urls import path

from .api.views import (
    ChangeTaskStatusAPIView,
    GetMyTasksAPIView,
    TeamTasksAPIView,
    TasksAPIView,
    TaskDetailAPIView,
    PendingApprovalsAPIView,
    ChangeTaskApprovalAPIView,
    EmployeeTasksAPIView
)

urlpatterns = [
    path(
        "tasks/",
        TasksAPIView.as_view(),
        name="tasks",
    ),
    path(
        "tasks/my/",
        GetMyTasksAPIView.as_view(),
        name="my-tasks",
    ),
    path(
        "tasks/pending-approvals/",
        PendingApprovalsAPIView.as_view(),
        name="pending-approvals",
    ),
    path(
        "team/tasks/",
        TeamTasksAPIView.as_view(),
        name="team-tasks",
    ),
    path(
        "tasks/<int:task_id>/status/",
        ChangeTaskStatusAPIView.as_view(),
        name="change-task-status",
    ),
    path(
        "tasks/<int:task_id>/approval/",
        ChangeTaskApprovalAPIView.as_view(),
        name="task-approval",
    ),
    path(
        "tasks/<int:task_id>/",
        TaskDetailAPIView.as_view(),
        name="task-detail",
    ),
    path(
        "employees/<int:employee_id>/tasks/",
        EmployeeTasksAPIView.as_view(),
        name="employee-tasks",
    ),
]