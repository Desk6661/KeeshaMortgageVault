from django.urls import path
from . import views

urlpatterns = [
    path("", views.submit_enquiry, name="submit_enquiry"),
]