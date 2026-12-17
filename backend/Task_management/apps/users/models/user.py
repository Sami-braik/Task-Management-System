from django.contrib.auth.models import AbstractUser
from django.contrib.auth.validators import UnicodeUsernameValidator
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        MANAGER = "MANAGER", "Manager"
        TEAM_LEADER = "TEAM_LEADER", "Team Leader"
        DEVELOPER = "DEVELOPER", "Developer"

    username_validator = UnicodeUsernameValidator()

    username = models.CharField(
        max_length=255,
        unique=True,
        validators=[username_validator],
    )

    first_name = models.CharField(
        max_length=255,
    )

    last_name = models.CharField(
        max_length=255,
    )

    email = models.EmailField(
        unique=True,
    )

    password = models.CharField(
        max_length=255,
    )

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
    )

    team_leader = models.ForeignKey(
        "self",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="developers",
    )

    USERNAME_FIELD = "username"

    REQUIRED_FIELDS = [
        "email",
        "first_name",
        "last_name",
        "role",
    ]

    def __str__(self):
        return self.get_full_name() or self.username
