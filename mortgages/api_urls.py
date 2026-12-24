from rest_framework.routers import DefaultRouter
from .views import MortgageProductViewSet

router = DefaultRouter()

router.register(
    "mortgages",
    MortgageProductViewSet,
    basename="mortgage"
)

urlpatterns = router.urls
