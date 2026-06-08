from django.db import models
from rest_framework import serializers, viewsets

class LawnBooking(models.Model):
    guest_name = models.CharField(max_length=100)
    event_type = models.CharField(max_length=50)
    is_ac = models.BooleanField(default=True)
    rooms_allotted = models.IntegerField(default=6)
    estimated_total = models.DecimalField(max_digits=10, decimal_places=2)
    booking_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Lawn Hold: {self.guest_name}"

class LawnBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = LawnBooking
        fields = '__all__'

class LawnBookingViewSet(viewsets.ModelViewSet):
    queryset = LawnBooking.objects.all().order_by('-booking_date')
    serializer_class = LawnBookingSerializer