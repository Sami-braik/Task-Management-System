from rest_framework import status
from rest_framework.exceptions import NotFound
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from ....users.permissions import IsManager, IsTeamLeader
from ...services import TaskApprovalService, TaskService
from ..serializers import (
    ChangeTaskApprovalSerializer,
    TaskDetailsSerializer,
)


class ChangeTaskApprovalAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsTeamLeader | IsManager,
    ]

    def patch(self, request, task_id):
        task = TaskService.get_task_by_id(task_id)

        input_serializer = ChangeTaskApprovalSerializer(
            data=request.data,
        )
        input_serializer.is_valid(raise_exception=True)

        updated_task = TaskApprovalService.update_approval_status(
            current_user=request.user,
            task=task,
            new_approval_status=(
                input_serializer.validated_data["approval_status"]
            ),
        )

        output_serializer = TaskDetailsSerializer(updated_task)

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )