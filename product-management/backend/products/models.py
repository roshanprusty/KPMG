from django.db import models
from django.conf import settings


class Product(models.Model):

    product_name = models.CharField(max_length=200)

    department = models.ForeignKey(
        "users.Department",
        on_delete=models.CASCADE
    )

    availability = models.CharField(max_length=20)

    chances_of_return = models.CharField(max_length=20)

    acceptance_prediction = models.CharField(max_length=50)

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    created_at = models.DateTimeField(auto_now_add=True)