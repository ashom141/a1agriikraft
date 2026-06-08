from django.db import models
from rest_framework import serializers, viewsets

# 💾 1. STORAGE OPTIMIZED DATABASE MODEL
class RestaurantReservation(models.Model):
    guest_name = models.CharField(max_length=100)
    total_covers = models.CharField(max_length=50)
    phone_number = models.CharField(max_length=15)
    target_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Table Reservation: {self.guest_name}"

# 🔌 2. DATA SERIALIZER
class RestaurantReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = RestaurantReservation
        fields = '__all__'

# 🎮 3. API VIEWSET CONTROLLER
class RestaurantReservationViewSet(viewsets.ModelViewSet):
    queryset = RestaurantReservation.objects.all().order_by('-created_at')
    serializer_class = RestaurantReservationSerializer