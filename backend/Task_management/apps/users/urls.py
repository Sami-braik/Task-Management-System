from django.urls import path
from rest_framework.permissions import AllowAny , IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.views import (
    TokenBlacklistView,
    TokenRefreshView,
)

from .api.views import (
    DeactivateEmployeeAPIView,
    EmployeeDetailAPIView,
    GetAllEmployeesAPIView,
    GetManagersAPIView,
    GetMyDevelopersAPIView,
    LoginAPIView,
    ManagerSignupAPIView,
    SignupAPIView,
)

urlpatterns = [
    path(
        "auth/login/",
        LoginAPIView.as_view(),
        name="login",
    ),
    path(
        "auth/logout/",
        TokenBlacklistView.as_view(
            authentication_classes=[JWTAuthentication],
            permission_classes=[IsAuthenticated],
        ),
        name="logout",
    ),
    path(
        "auth/token/refresh/",
        TokenRefreshView.as_view(
            permission_classes=[AllowAny]
        ),
        name="token-refresh",
    ),
    path(
        "auth/signup/",
        SignupAPIView.as_view(),
        name="signup",
    ),
    path(
        "auth/manager-signup/",
        ManagerSignupAPIView.as_view(),
        name="manager-signup",
    ),
    path(
        "team/developers/",
        GetMyDevelopersAPIView.as_view(),
        name="team-developers",
    ),
    path(
        "employees/",
        GetAllEmployeesAPIView.as_view(),
        name="employees",
    ),
    path(
        "managers/",
        GetManagersAPIView.as_view(),
        name="managers",
    ),
    path(
        "employees/<int:employee_id>/",
        EmployeeDetailAPIView.as_view(),
        name="employee-detail",
    ),
    path(
        "employees/<int:employee_id>/deactivate/",
        DeactivateEmployeeAPIView.as_view(),
        name="deactivate-employee",
    ),
]