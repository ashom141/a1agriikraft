from django.urls import path, include
from rest_framework.routers import DefaultRouter

# Import ViewSets from hospitality.views
from hospitality.views import (
    LawnBookingViewSet,
    RestaurantReservationViewSet,
    LiquorBrandViewSet,
    BarOrderViewSet
)

router = DefaultRouter()
router.register(r'lawn-bookings', LawnBookingViewSet)
router.register(r'restaurant-reservations', RestaurantReservationViewSet)
router.register(r'liquor-vault', LiquorBrandViewSet)
router.register(r'bar-orders', BarOrderViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
]