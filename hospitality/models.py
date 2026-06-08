from django.db import models

class LawnBooking(models.Model):
    EVENT_CHOICES = [
        ('birthday', 'Birthday Celebration'),
        ('marriage', 'Grand Marriage / Wedding'),
        ('engagement', 'Engagement Ceremony'),
        ('other', 'Custom Event / Gathering'),
    ]
    guest_name = models.CharField(max_length=255)
    phone_number = models.CharField(max_length=15, default='')
    event_date = models.DateField(null=True, blank=True)
    event_type = models.CharField(max_length=50, choices=EVENT_CHOICES, default='birthday')
    guest_count = models.IntegerField(default=100)
    is_ac = models.BooleanField(default=True)
    rooms_allotted = models.IntegerField(default=6)
    estimated_total = models.DecimalField(max_digits=10, decimal_places=2)
    booking_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Lawn: {self.guest_name} ({self.event_type})"


class RestaurantReservation(models.Model):
    guest_name = models.CharField(max_length=255)
    total_covers = models.CharField(max_length=50)
    phone_number = models.CharField(max_length=15)
    target_date = models.DateField()
    ordered_items = models.TextField(default='', blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Table: {self.guest_name} - {self.total_covers} Seats"


class LiquorBrand(models.Model):
    name = models.CharField(max_length=255)
    category = models.CharField(max_length=100)  # whisky, vodka, tequila, etc.
    region = models.CharField(max_length=255)
    age = models.CharField(max_length=50)
    asset_class = models.CharField(max_length=255)
    price = models.IntegerField(default=950)
    img = models.CharField(max_length=255, blank=True, null=True)  # URL strings to save storage footprint
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class BarOrder(models.Model):
    guest_name = models.CharField(max_length=255)
    phone_number = models.CharField(max_length=15)
    item_name = models.CharField(max_length=255)
    order_type = models.CharField(max_length=50)  # 'pour' or 'pack'
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Bar Order: {self.guest_name} - {self.item_name} ({self.order_type})"