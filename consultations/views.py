from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import ConsultationForm

def book_consultation(request):
    if request.method == "POST":
        form = ConsultationForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, "Your consultation request has been submitted!")
            return redirect("book_consultation")
    else:
        form = ConsultationForm()

    return render(request, "consultations/book.html", {"form": form})