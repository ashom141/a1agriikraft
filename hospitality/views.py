from rest_framework import viewsets, filters
from .models import LawnBooking, RestaurantReservation, LiquorBrand, BarOrder
from .serializers import LawnBookingSerializer, RestaurantReservationSerializer, LiquorBrandSerializer, BarOrderSerializer

class LawnBookingViewSet(viewsets.ModelViewSet):
    queryset = LawnBooking.objects.all().order_by('-booking_date')
    serializer_class = LawnBookingSerializer

class RestaurantReservationViewSet(viewsets.ModelViewSet):
    queryset = RestaurantReservation.objects.all().order_by('-created_at')
    serializer_class = RestaurantReservationSerializer

class LiquorBrandViewSet(viewsets.ModelViewSet):
    queryset = LiquorBrand.objects.all().order_by('name')
    serializer_class = LiquorBrandSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'category', 'region']

class BarOrderViewSet(viewsets.ModelViewSet):
    queryset = BarOrder.objects.all().order_by('-created_at')
    serializer_class = BarOrderSerializer