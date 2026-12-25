from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import EnquiryForm

def submit_enquiry(request):
    if request.method == "POST":
        form = EnquiryForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, "Your enquiry has been submitted!")
            return redirect("submit_enquiry")
    else:
        form = EnquiryForm()

    return render(request, "enquiries/contact.html", {"form": form})