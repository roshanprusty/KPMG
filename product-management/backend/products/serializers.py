from rest_framework import serializers
from .models import Product


class ProductSerializer(serializers.ModelSerializer):

    department_name = serializers.CharField(
        source='department.name',
        read_only=True
    )

    class Meta:
        model = Product
        fields = [
            'id',
            'product_name',
            'department',
            'department_name',
            'availability',
            'chances_of_return',
            'acceptance_prediction',
            'created_by',
            'created_at'
        ]

        read_only_fields = [
            'acceptance_prediction',
            'created_by',
            'created_at'
        ]