from rest_framework import serializers

from ...models import Task


class TaskSerializer(serializers.ModelSerializer):
    created_by_name = serializers.CharField(
        source="created_by.username",
        read_only=True,
    )
    assigned_to_name = serializers.CharField(
        source="assigned_to.username",
        read_only=True,
        allow_null=True,
    )
    approved_by_name = serializers.CharField(
        source="approved_by.username",
        read_only=True,
        allow_null=True,
    )

    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "description",
            "status",
            "approval_status",
            "priority",
            "assigned_to_name",
            "created_by_name",
            "approved_by_name",
            "due_date",
            "approved_at",
            "created_at",
        ]
        read_only_fields = fields


class CreateTaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = [
            "title",
            "description",
            "priority",
            "assigned_to",
            "due_date",
        ]
        extra_kwargs = {
            "assigned_to": {
                "required": True,
                "allow_null": False,
            },
        }


class CreatePendingTaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = [
            "title",
            "description",
            "priority",
            "due_date",
        ]


class CreatePersonalTaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = [
            "title",
            "description",
            "priority",
            "due_date",
        ]


class UpdateTaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = [
            "title",
            "description",
            "priority",
            "assigned_to",
            "due_date",
        ]
        extra_kwargs = {
            "title": {"required": False},
            "description": {"required": False},
            "priority": {"required": False},
            "assigned_to": {"required": False, "allow_null": False},
            "due_date": {"required": False},
        }


class ChangeTaskStatusSerializer(serializers.Serializer):
    status = serializers.ChoiceField(
        choices=Task.Status.choices,
    )


class ChangeTaskApprovalSerializer(serializers.Serializer):
    approval_status = serializers.ChoiceField(
        choices=[
            Task.ApprovalStatus.APPROVED,
            Task.ApprovalStatus.REJECTED,
        ],
    )


class TaskDetailsSerializer(serializers.ModelSerializer):
    created_by_name = serializers.CharField(
        source="created_by.username",
        read_only=True,
    )
    assigned_to_name = serializers.CharField(
        source="assigned_to.username",
        read_only=True,
        allow_null=True,
    )
    approved_by_name = serializers.CharField(
        source="approved_by.username",
        read_only=True,
        allow_null=True,
    )

    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "description",
            "status",
            "approval_status",
            "priority",
            "created_by",
            "created_by_name",
            "assigned_to",
            "assigned_to_name",
            "approved_by",
            "approved_by_name",
            "due_date",
            "approved_at",
            "created_at",
            "updated_at",
        ]
        read_only_fields = fields