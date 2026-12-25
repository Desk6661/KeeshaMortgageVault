from django.shortcuts import render, redirect
from django.contrib.auth import login, logout
from django.contrib.auth.decorators import login_required
from django.contrib import messages

from .forms import RegisterForm, LoginForm
from .models import CustomerProfile

from mortgages.models import MortgageProduct
from consultations.models import Consultation
from enquiries.models import Enquiry
from documents.models import CustomerDocument


def register_view(request):

    if request.user.is_authenticated:
        return redirect("dashboard")

    if request.method == "POST":
        form = RegisterForm(request.POST)

        if form.is_valid():

            user = form.save()

            CustomerProfile.objects.create(user=user)

            login(request, user)

            messages.success(
                request,
                "Your KMV account has been created successfully!"
            )

            return redirect("dashboard")

    else:
        form = RegisterForm()

    return render(request, "accounts/register.html", {
        "form": form
    })


def login_view(request):

    if request.user.is_authenticated:
        return redirect("dashboard")

    if request.method == "POST":
        form = LoginForm(request, data=request.POST)

        if form.is_valid():

            user = form.get_user()

            login(request, user)

            messages.success(
                request,
                f"Welcome back, {user.first_name or user.username}!"
            )

            return redirect("dashboard")

    else:
        form = LoginForm(request)

    return render(request, "accounts/login.html", {
        "form": form
    })


def logout_view(request):

    if request.method == "POST":

        logout(request)

        messages.success(
            request,
            "You have been logged out successfully."
        )

    return redirect("home")


@login_required
def dashboard_view(request):
    user = request.user

    context = {
        "documents": CustomerDocument.objects.filter(user=user),
        "consultations": Consultation.objects.filter(email=user.email),
        "enquiries": Enquiry.objects.filter(email=user.email),
        "mortgage_count": MortgageProduct.objects.filter(is_active=True).count(),
    }

    return render(request, "accounts/dashboard.html", context)