from django.urls import path
from .views import CurrentUserView, DepartmentListView

urlpatterns = [
    path(
        "departments/",
        DepartmentListView.as_view()
    ),
    path(
        'me/',
        CurrentUserView.as_view(),
        name='current-user'
    )
]