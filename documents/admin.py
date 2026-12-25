from django.contrib import admin
from .models import CustomerDocument

@admin.register(CustomerDocument)
class CustomerDocumentAdmin(admin.ModelAdmin):
    list_display = ("title", "user", "document_type", "uploaded_at")
    list_filter = ("document_type", "uploaded_at")
    search_fields = ("title", "user__username", "user__email")
    ordering = ("-uploaded_at",)