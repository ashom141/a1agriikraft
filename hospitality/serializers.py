from rest_framework import serializers
from .models import LawnBooking, RestaurantReservation, LiquorBrand, BarOrder

class LawnBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = LawnBooking
        fields = '__all__'

class RestaurantReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = RestaurantReservation
        fields = '__all__'

class LiquorBrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = LiquorBrand
        fields = '__all__'

class BarOrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = BarOrder
        fields = '__all__'