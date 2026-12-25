from django.contrib import admin
from .models import MortgageProduct


@admin.register(MortgageProduct)
class MortgageProductAdmin(admin.ModelAdmin):

    list_display = (
        "name",
        "loan_type",
        "interest_rate",
        "min_loan_amount",
        "max_loan_amount",
        "is_active",
    )

    list_filter = (
        "loan_type",
        "is_active",
    )

    search_fields = (
        "name",
        "description",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }

    list_display = ("name", "loan_type", "interest_rate", "is_active")
    list_filter = ("loan_type", "is_active")
    search_fields = ("name", "description")
    list_editable = ("is_active",)