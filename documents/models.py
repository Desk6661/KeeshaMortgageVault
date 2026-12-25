from django.db import models
from django.contrib.auth.models import User
import os

def document_upload_path(instance, filename):
    return f"documents/user_{instance.user.id}/{filename}"


class CustomerDocument(models.Model):
    DOCUMENT_TYPES = [
        ("identity", "Identity Proof"),
        ("income", "Income Proof"),
        ("bank", "Bank Statement"),
        ("property", "Property Document"),
        ("other", "Other"),
    ]

    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="documents"
    )
    title = models.CharField(max_length=150)
    document_type = models.CharField(max_length=20, choices=DOCUMENT_TYPES)
    file = models.FileField(upload_to=document_upload_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.user.username}"

    def filename(self):
        return os.path.basename(self.file.name)