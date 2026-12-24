from django import forms
from django.contrib.auth.models import User
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm


class RegisterForm(UserCreationForm):

    email = forms.EmailField(required=True)

    first_name = forms.CharField(max_length=150, required=True)

    last_name = forms.CharField(max_length=150, required=True)

    class Meta:
        model = User

        fields = [
            "first_name",
            "last_name",
            "username",
            "email",
            "password1",
            "password2",
        ]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        for field in self.fields.values():
            field.widget.attrs.update({
                "class": (
                    "w-full rounded-xl border border-slate-200 "
                    "px-4 py-3 outline-none focus:border-amber-500 "
                    "focus:ring-2 focus:ring-amber-500/20"
                )
            })

    def clean_email(self):
        email = self.cleaned_data["email"]

        if User.objects.filter(email__iexact=email).exists():
            raise forms.ValidationError(
                "An account with this email already exists."
            )

        return email

    def save(self, commit=True):
        user = super().save(commit=False)

        user.email = self.cleaned_data["email"]
        user.first_name = self.cleaned_data["first_name"]
        user.last_name = self.cleaned_data["last_name"]

        if commit:
            user.save()

        return user


class LoginForm(AuthenticationForm):

    username = forms.CharField(
        widget=forms.TextInput(attrs={
            "class": (
                "w-full rounded-xl border border-slate-200 "
                "px-4 py-3 outline-none focus:border-amber-500 "
                "focus:ring-2 focus:ring-amber-500/20"
            ),
            "placeholder": "Enter your username"
        })
    )

    password = forms.CharField(
        widget=forms.PasswordInput(attrs={
            "class": (
                "w-full rounded-xl border border-slate-200 "
                "px-4 py-3 outline-none focus:border-amber-500 "
                "focus:ring-2 focus:ring-amber-500/20"
            ),
            "placeholder": "Enter your password"
        })
    )
