from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from Task_management.common.ordering import get_safe_ordering

from ....users.permissions import (
    IsDeveloper,
    IsManager,
    IsTeamLeader,
)
from ....users.services import UserService
from ...services import TaskService
from ..serializers import (
    ChangeTaskStatusSerializer,
    CreatePendingTaskSerializer,
    CreatePersonalTaskSerializer,
    CreateTaskSerializer,
    TaskDetailsSerializer,
    TaskSerializer,
    UpdateTaskSerializer,
)


TASK_ORDERING_FIELDS = {
    "title",
    "status",
    "approval_status",
    "priority",
    "due_date",
    "created_at",
    "updated_at",
}


class GetMyTasksAPIView(APIView):
    def get_permissions(self):
        if self.request.method == "POST":
            permission_classes = [
                IsAuthenticated,
                IsManager,
            ]
        else:
            permission_classes = [
                IsAuthenticated,
            ]

        return [
            permission()
            for permission in permission_classes
        ]

    def get(self, request):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=TASK_ORDERING_FIELDS,
            default_ordering="-created_at",
        )

        tasks = TaskService.get_my_tasks(
            user=request.user,
            ordering=ordering,
        )

        output_serializer = TaskSerializer(
            tasks,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )

    def post(self, request):
        input_serializer = CreatePersonalTaskSerializer(
            data=request.data,
        )
        input_serializer.is_valid(
            raise_exception=True
        )

        task = TaskService.create_personal_task(
            current_user=request.user,
            **input_serializer.validated_data,
        )

        output_serializer = TaskDetailsSerializer(task)

        return Response(
            output_serializer.data,
            status=status.HTTP_201_CREATED,
        )


class ChangeTaskStatusAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsDeveloper | IsTeamLeader | IsManager,
    ]

    def patch(self, request, task_id):
        task = TaskService.get_task_by_id(task_id)

        input_serializer = ChangeTaskStatusSerializer(
            data=request.data,
        )
        input_serializer.is_valid(
            raise_exception=True
        )

        updated_task = TaskService.update_task_status(
            current_user=request.user,
            task=task,
            new_status=(
                input_serializer.validated_data["status"]
            ),
        )

        output_serializer = TaskDetailsSerializer(
            updated_task
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )


class TeamTasksAPIView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            permission_classes = [
                IsAuthenticated,
                IsTeamLeader,
            ]

        elif self.request.method == "POST":
            permission_classes = [
                IsAuthenticated,
                IsTeamLeader | IsManager,
            ]

        else:
            permission_classes = [
                IsAuthenticated,
            ]

        return [
            permission()
            for permission in permission_classes
        ]

    def get(self, request):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=TASK_ORDERING_FIELDS,
            default_ordering="-created_at",
        )

        tasks = TaskService.get_my_team_tasks(
            user=request.user,
            ordering=ordering,
        )

        output_serializer = TaskSerializer(
            tasks,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )

    def post(self, request):
        input_serializer = CreateTaskSerializer(
            data=request.data,
        )
        input_serializer.is_valid(
            raise_exception=True
        )

        task = TaskService.create_task(
            current_user=request.user,
            **input_serializer.validated_data,
        )

        output_serializer = TaskDetailsSerializer(task)

        return Response(
            output_serializer.data,
            status=status.HTTP_201_CREATED,
        )


class TasksAPIView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            permission_classes = [
                IsAuthenticated,
                IsManager,
            ]

        elif self.request.method == "POST":
            permission_classes = [
                IsAuthenticated,
                IsDeveloper | IsTeamLeader,
            ]

        else:
            permission_classes = [
                IsAuthenticated,
            ]

        return [
            permission()
            for permission in permission_classes
        ]

    def get(self, request):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=TASK_ORDERING_FIELDS,
            default_ordering="-created_at",
        )

        tasks = TaskService.get_all_tasks(
            current_user=request.user,
            ordering=ordering,
        )

        output_serializer = TaskSerializer(
            tasks,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )

    def post(self, request):
        input_serializer = CreatePendingTaskSerializer(
            data=request.data,
        )
        input_serializer.is_valid(
            raise_exception=True
        )

        task = TaskService.create_pending_task(
            current_user=request.user,
            **input_serializer.validated_data,
        )

        output_serializer = TaskDetailsSerializer(task)

        return Response(
            output_serializer.data,
            status=status.HTTP_201_CREATED,
        )


class TaskDetailAPIView(APIView):
    def get_permissions(self):
        if self.request.method == "PATCH":
            permission_classes = [
                IsAuthenticated,
                IsManager | IsTeamLeader,
            ]

        elif self.request.method == "DELETE":
            permission_classes = [
                IsAuthenticated,
                IsManager | IsTeamLeader | IsDeveloper,
            ]

        else:
            permission_classes = [
                IsAuthenticated,
            ]

        return [
            permission()
            for permission in permission_classes
        ]

    def get(self, request, task_id):
        task = TaskService.get_task_by_id(task_id)
        TaskService.check_task_visibility(
            current_user=request.user,
            task=task,
        )

        output_serializer = TaskDetailsSerializer(task)

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )

    def patch(self, request, task_id):
        task = TaskService.get_task_by_id(task_id)

        input_serializer = UpdateTaskSerializer(
            task,
            data=request.data,
            partial=True,
        )
        input_serializer.is_valid(raise_exception=True)

        updated_task = TaskService.update_task_details(
            current_user=request.user,
            task=task,
            **input_serializer.validated_data,
        )

        output_serializer = TaskDetailsSerializer(
            updated_task
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )

    def delete(self, request, task_id):
        task = TaskService.get_task_by_id(task_id)

        TaskService.delete_task(
            current_user=request.user,
            task=task,
        )

        return Response(
            status=status.HTTP_204_NO_CONTENT,
        )


class PendingApprovalsAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsManager | IsTeamLeader,
    ]

    def get(self, request):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=TASK_ORDERING_FIELDS,
            default_ordering="-created_at",
        )

        tasks = TaskService.get_pending_approvals(
            current_user=request.user,
            ordering=ordering,
        )

        output_serializer = TaskSerializer(
            tasks,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )


class EmployeeTasksAPIView(APIView):
    # Managers can view any employee's tasks; Team Leaders can view their
    # own Developers' tasks. The fine-grained check happens in
    # TaskService.get_employee_tasks.
    permission_classes = [
        IsAuthenticated,
    ]

    def get(self, request, employee_id):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=TASK_ORDERING_FIELDS,
            default_ordering="-created_at",
        )

        employee = UserService.get_employee_by_id(
            employee_id=employee_id
        )

        tasks = TaskService.get_employee_tasks(
            current_user=request.user,
            employee=employee,
            ordering=ordering,
        )

        output_serializer = TaskSerializer(
            tasks,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )