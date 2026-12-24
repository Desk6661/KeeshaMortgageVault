from django.db import models
from django.utils.text import slugify


class MortgageProduct(models.Model):

    LOAN_TYPES = [
        ("fixed", "Fixed Rate"),
        ("variable", "Variable Rate"),
        ("government", "Government Scheme"),
    ]

    name = models.CharField(max_length=200, unique=True)

    slug = models.SlugField(
        max_length=220,
        unique=True,
        blank=True
    )

    description = models.TextField()

    loan_type = models.CharField(
        max_length=20,
        choices=LOAN_TYPES,
        default="fixed"
    )

    interest_rate = models.DecimalField(
        max_digits=5,
        decimal_places=2
    )

    min_loan_amount = models.DecimalField(
        max_digits=14,
        decimal_places=2
    )

    max_loan_amount = models.DecimalField(
        max_digits=14,
        decimal_places=2
    )

    min_tenure = models.PositiveIntegerField(
        help_text="Minimum tenure in years"
    )

    max_tenure = models.PositiveIntegerField(
        help_text="Maximum tenure in years"
    )

    processing_fee = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=0
    )

    features = models.TextField(
        blank=True,
        help_text="Enter product features, one per line."
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):

        if not self.slug:
            self.slug = slugify(self.name)

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name

    class Meta:
        ordering = ["name"]
        verbose_name = "Mortgage Product"
        verbose_name_plural = "Mortgage Products"
