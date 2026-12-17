from rest_framework.views import APIView
from rest_framework import status
from rest_framework.response import Response
from ..serializers import SignupSerializer , LoginSerializer , EmployeeSerializer , ManagerSignupSerializer
from ...services import UserService
from ...permissions import IsManager
from rest_framework.permissions import AllowAny , IsAuthenticated
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.tokens import RefreshToken

class SignupAPIView(APIView):
    permission_classes = [IsAuthenticated, IsManager]

    def post(self, request):
        input_serializer = SignupSerializer(
            data=request.data
        )
        input_serializer.is_valid(raise_exception=True)

        employee = UserService.create_employee(
            current_user=request.user,
            **input_serializer.validated_data,
        )

        output_serializer = EmployeeSerializer(employee)

        return Response(
            output_serializer.data,
            status=status.HTTP_201_CREATED,
        )
class LoginAPIView(TokenObtainPairView):
    serializer_class = LoginSerializer
    permission_classes = [AllowAny]


class ManagerSignupAPIView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        input_serializer = ManagerSignupSerializer(
            data=request.data
        )
        input_serializer.is_valid(raise_exception=True)

        manager = UserService.create_manager(
            **input_serializer.validated_data,
        )

        refresh = RefreshToken.for_user(manager)
        refresh["username"] = manager.username
        refresh["email"] = manager.email
        refresh["role"] = manager.role

        return Response(
            {
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "user": {
                    "id": manager.id,
                    "username": manager.username,
                    "email": manager.email,
                    "first_name": manager.first_name,
                    "last_name": manager.last_name,
                    "role": manager.role,
                },
            },
            status=status.HTTP_201_CREATED,
        )
