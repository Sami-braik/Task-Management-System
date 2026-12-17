from rest_framework import serializers

from ....users.models import User
from rest_framework_simplejwt.serializers import (
    TokenObtainPairSerializer,
)


class SignupSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
            "role",
            "team_leader",
        ]

        extra_kwargs = {
            "password": {
                "write_only": True,
                "min_length": 8,
            },
            "team_leader": {
                "required": True,
                "allow_null": False,
            },
        }


class ManagerSignupSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            "username",
            "email",
            "password",
            "first_name",
            "last_name",
        ]

        extra_kwargs = {
            "password": {
                "write_only": True,
                "min_length": 8,
            },
        }


class LoginSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        token["username"] = user.username
        token["email"] = user.email
        token["role"] = user.role

        return token

    def validate(self, attrs):
        data = super().validate(attrs)

        data["user"] = {
            "id": self.user.id,
            "username": self.user.username,
            "email": self.user.email,
            "first_name": self.user.first_name,
            "last_name": self.user.last_name,
            "role": self.user.role,
        }

        return data    

class EmployeeSerializer(serializers.ModelSerializer):
    team_leader_username = serializers.CharField(
        source="team_leader.username",
        read_only=True,
    )

    class Meta:
        model = User

        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "team_leader",
            "team_leader_username",
            "is_active",
            "date_joined",
        ]    