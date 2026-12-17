from django.contrib import admin
from django.urls import include, path


urlpatterns = [
    path("admin/", admin.site.urls),

    path(
        "api/",
        include("Task_management.apps.tasks.urls"),
    ),

    path(
        "api/",
        include("Task_management.apps.users.urls"),
    ),
]
