from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Product
from .serializers import ProductSerializer
from .permissions import IsStaffUser


class ProductListCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        user = request.user

        if user.role == "STAFF":

            products = Product.objects.filter(
                created_by=user
            )

        elif user.role == "HEAD":

            products = Product.objects.filter(
                department=user.department
            )

        else:

            products = Product.objects.all()

        serializer = ProductSerializer(
            products,
            many=True
        )

        return Response(serializer.data)

    def post(self, request):

        if request.user.role != "STAFF":
            return Response(
                {"message": "Only staff can add products"},
                status=403
            )

        availability = request.data.get(
            "availability"
        )

        return_chance = request.data.get(
            "chances_of_return"
        )

        prediction = (
            "Not Acceptable"
            if availability == "HIGH"
            or return_chance == "HIGH"
            else "Acceptable"
        )

        serializer = ProductSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        serializer.save(
            created_by=request.user,
            acceptance_prediction=prediction
        )

        return Response(
            serializer.data,
            status=201
        )