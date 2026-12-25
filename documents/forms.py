from django import forms
from .models import CustomerDocument

class DocumentUploadForm(forms.ModelForm):
    class Meta:
        model = CustomerDocument
        fields = ["title", "document_type", "file"]