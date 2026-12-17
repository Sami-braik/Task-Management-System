from rest_framework import serializers

from ....users.models import User

class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields=[
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "team_leader",
        ]

        
        read_only_fields = [
            "id",
        ]

class UserDetailSerializer(serializers.ModelSerializer):

    team_leader_name = serializers.CharField(source="team_leader.username" , read_only=True , allow_null=True)

    class Meta:
        model = User

        fields=[
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "team_leader",
            "team_leader_name",
            "is_active",
            "date_joined",
        ]

        read_only_fields = [
            "is_active",
            "date_joined",
        ]
