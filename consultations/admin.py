from django.contrib import admin
from .models import Consultation

@admin.register(Consultation)
class ConsultationAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "phone", "preferred_date", "status", "created_at")
    list_filter = ("status", "preferred_date")
    search_fields = ("name", "email", "phone")
    list_editable = ("status",)
    ordering = ("-created_at",)