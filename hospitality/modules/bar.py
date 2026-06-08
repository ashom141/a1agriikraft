from django.db import models
from rest_framework import serializers, viewsets, filters

# 💾 1. STORAGE OPTIMIZED DATABASE MODEL
class LiquorBrand(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50)
    region = models.CharField(max_length=50)
    age = models.CharField(max_length=30)
    asset_class = models.CharField(max_length=50)
    price = models.IntegerField(default=950)
    img = models.CharField(max_length=255, blank=True, null=True) # Text URLs only to save storage!
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return self.name

# 🔌 2. DATA SERIALIZER
class LiquorBrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = LiquorBrand
        fields = '__all__'

# 🎮 3. API VIEWSET CONTROLLER
class LiquorBrandViewSet(viewsets.ModelViewSet):
    queryset = LiquorBrand.objects.all().order_by('name')
    serializer_class = LiquorBrandSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'category', 'region']