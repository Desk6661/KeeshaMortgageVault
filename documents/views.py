from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .forms import DocumentUploadForm
from .models import CustomerDocument

@login_required
def upload_document(request):
    if request.method == "POST":
        form = DocumentUploadForm(request.POST, request.FILES)
        if form.is_valid():
            document = form.save(commit=False)
            document.user = request.user
            document.save()
            messages.success(request, "Document uploaded successfully!")
            return redirect("upload_document")
    else:
        form = DocumentUploadForm()

    documents = CustomerDocument.objects.filter(user=request.user)

    return render(request, "documents/upload.html", {
        "form": form,
        "documents": documents,
    })