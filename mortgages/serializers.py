from rest_framework import serializers
from .models import MortgageProduct


class MortgageProductSerializer(serializers.ModelSerializer):

    class Meta:
        model = MortgageProduct

        fields = [
            "id",
            "name",
            "slug",
            "description",
            "loan_type",
            "interest_rate",
            "min_loan_amount",
            "max_loan_amount",
            "min_tenure",
            "max_tenure",
            "processing_fee",
            "features",
            "is_active",
            "created_at",
        ]

        read_only_fields = ["id", "slug", "created_at"]
