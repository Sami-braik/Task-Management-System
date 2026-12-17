from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from Task_management.common.ordering import get_safe_ordering

from ...permissions import IsManager, IsTeamLeader
from ...services import UserService
from ..serializers import (
    UserDetailSerializer,
    UserSerializer,
)


EMPLOYEE_ORDERING_FIELDS = {
    "username",
    "email",
    "first_name",
    "last_name",
    "role",
    "date_joined",
}


class GetMyDevelopersAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsTeamLeader,
    ]

    def get(self, request):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=EMPLOYEE_ORDERING_FIELDS,
            default_ordering="username",
        )

        developers = (
            UserService.get_employees_by_team_leader(
                team_leader=request.user,
                ordering=ordering,
            )
        )

        output_serializer = UserDetailSerializer(
            developers,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )


class GetAllEmployeesAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsManager,
    ]

    def get(self, request):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=EMPLOYEE_ORDERING_FIELDS,
            default_ordering="username",
        )

        employees = UserService.get_all_employees(
            current_user=request.user,
            ordering=ordering,
        )

        output_serializer = UserDetailSerializer(
            employees,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )


class GetManagersAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsManager,
    ]

    def get(self, request):
        ordering = get_safe_ordering(
            request=request,
            allowed_fields=EMPLOYEE_ORDERING_FIELDS,
            default_ordering="username",
        )

        managers = UserService.get_managers(
            current_user=request.user,
            ordering=ordering,
        )

        output_serializer = UserDetailSerializer(
            managers,
            many=True,
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )


class EmployeeDetailAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
    ]

    def get(self, request, employee_id):
        employee = UserService.get_employee_for_viewer(
            current_user=request.user,
            employee_id=employee_id,
        )

        output_serializer = UserDetailSerializer(
            employee
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )

    def patch(self, request, employee_id):
        employee = UserService.get_employee_by_id(
            employee_id=employee_id
        )

        input_serializer = UserSerializer(
            employee,
            data=request.data,
            partial=True,
        )
        input_serializer.is_valid(
            raise_exception=True
        )

        updated_employee = UserService.update_employee(
            current_user=request.user,
            employee=employee,
            **input_serializer.validated_data,
        )

        output_serializer = UserDetailSerializer(
            updated_employee
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )


class DeactivateEmployeeAPIView(APIView):
    permission_classes = [
        IsAuthenticated,
        IsManager,
    ]

    def post(self, request, employee_id):
        employee = UserService.get_employee_by_id(
            employee_id=employee_id
        )

        updated_employee = UserService.deactivate_employee(
            current_user=request.user,
            employee=employee,
        )

        output_serializer = UserDetailSerializer(
            updated_employee
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_200_OK,
        )