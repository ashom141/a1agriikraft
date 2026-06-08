from django.urls import path, include
from rest_framework.routers import DefaultRouter
from hospitality.modules.lawn import LawnBookingViewSet
from hospitality.modules.restaurant import RestaurantReservationViewSet
from hospitality.modules.bar import LiquorBrandViewSet

router = DefaultRouter()
router.register(r'lawnbookings', LawnBookingViewSet)
router.register(r'restaurantreservations', RestaurantReservationViewSet)
router.register(r'liquorvault', LiquorBrandViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
]