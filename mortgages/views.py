from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import MortgageProduct
from .serializers import MortgageProductSerializer
from .permissions import IsAdminOrReadOnly

from django.shortcuts import render

class MortgageProductViewSet(viewsets.ModelViewSet):

    serializer_class = MortgageProductSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):

        if self.request.user.is_staff:
            return MortgageProduct.objects.all()

        return MortgageProduct.objects.filter(is_active=True)

    
def mortgage_list_page(request):
        return render(request, "mortgages.html")