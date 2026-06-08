import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'golden_backend.settings')
django.setup()

from hospitality.models import LawnBooking, RestaurantReservation, LiquorBrand, BarOrder
from datetime import date

def seed_all():
    print("Deleting old entries...")
    LawnBooking.objects.all().delete()
    RestaurantReservation.objects.all().delete()
    LiquorBrand.objects.all().delete()
    BarOrder.objects.all().delete()

    print("Seeding 100 Premium Liquor Brands...")
    brands = [
        # === WHISKY (25) ===
        {"name": "Macallan Amber Reserve", "category": "whisky", "region": "Scotland", "age": "18 Years", "asset_class": "Rare", "price": 1500, "img": "https://images.unsplash.com/photo-1569437019302-a25650fadc8c?auto=format&fit=crop&w=400&q=80", "is_available": True},
        {"name": "The Golden Oak Scotch", "category": "whisky", "region": "Scotland", "age": "25 Years", "asset_class": "Prestige", "price": 1200, "img": "https://images.unsplash.com/photo-1527281400828-ac34e5899b5a?auto=format&fit=crop&w=400&q=80", "is_available": True},
        {"name": "Glenfiddich Solera Reserve", "category": "whisky", "region": "Scotland", "age": "15 Years", "asset_class": "Premium", "price": 950, "img": "", "is_available": True},
        {"name": "Lagavulin Islay Malt", "category": "whisky", "region": "Scotland", "age": "16 Years", "asset_class": "Rare", "price": 1350, "img": "", "is_available": True},
        {"name": "Talisker Storm Cask", "category": "whisky", "region": "Scotland", "age": "10 Years", "asset_class": "Premium", "price": 850, "img": "", "is_available": True},
        {"name": "Oban Coastal Reserve", "category": "whisky", "region": "Scotland", "age": "14 Years", "asset_class": "Premium", "price": 1100, "img": "", "is_available": True},
        {"name": "Laphroaig Peated Cask", "category": "whisky", "region": "Scotland", "age": "10 Years", "asset_class": "Premium", "price": 800, "img": "", "is_available": True},
        {"name": "Balvenie DoubleWood", "category": "whisky", "region": "Scotland", "age": "12 Years", "asset_class": "Premium", "price": 900, "img": "", "is_available": True},
        {"name": "Dalmore Port Wood", "category": "whisky", "region": "Scotland", "age": "12 Years", "asset_class": "Rare", "price": 1250, "img": "", "is_available": True},
        {"name": "Glenmorangie Original", "category": "whisky", "region": "Scotland", "age": "10 Years", "asset_class": "Premium", "price": 750, "img": "", "is_available": True},
        {"name": "Yamazaki Single Malt", "category": "whisky", "region": "Japan", "age": "12 Years", "asset_class": "Ultra Luxury", "price": 2800, "img": "", "is_available": True},
        {"name": "Hibiki Harmony Blend", "category": "whisky", "region": "Japan", "age": "N/A", "asset_class": "Ultra Luxury", "price": 2600, "img": "", "is_available": True},
        {"name": "Hakushu Forest Malt", "category": "whisky", "region": "Japan", "age": "12 Years", "asset_class": "Ultra Luxury", "price": 2700, "img": "", "is_available": True},
        {"name": "Jameson Black Barrel", "category": "whisky", "region": "Ireland", "age": "Triple Distilled", "asset_class": "Premium", "price": 650, "img": "", "is_available": True},
        {"name": "Jack Daniel's Single Barrel", "category": "whisky", "region": "USA", "age": "N/A", "asset_class": "Premium", "price": 700, "img": "", "is_available": True},
        {"name": "Maker's Mark Cask Strength", "category": "whisky", "region": "USA", "age": "N/A", "asset_class": "Premium", "price": 750, "img": "", "is_available": True},
        {"name": "Woodford Reserve Double Oaked", "category": "whisky", "region": "USA", "age": "N/A", "asset_class": "Rare", "price": 950, "img": "", "is_available": True},
        {"name": "Bulleit Frontier Bourbon", "category": "whisky", "region": "USA", "age": "10 Years", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "Buffalo Trace Bourbon", "category": "whisky", "region": "USA", "age": "N/A", "asset_class": "Premium", "price": 550, "img": "", "is_available": True},
        {"name": "Chivas Regal Gold Signature", "category": "whisky", "region": "Scotland", "age": "18 Years", "asset_class": "Rare", "price": 1150, "img": "", "is_available": True},
        {"name": "Johnnie Walker Blue Label", "category": "whisky", "region": "Scotland", "age": "Prestige Blend", "asset_class": "Prestige", "price": 3800, "img": "", "is_available": True},
        {"name": "Johnnie Walker Double Black", "category": "whisky", "region": "Scotland", "age": "N/A", "asset_class": "Premium", "price": 750, "img": "", "is_available": True},
        {"name": "Glenlivet Founder's Reserve", "category": "whisky", "region": "Scotland", "age": "N/A", "asset_class": "Premium", "price": 800, "img": "", "is_available": True},
        {"name": "Ardbeg Islay Ten", "category": "whisky", "region": "Scotland", "age": "10 Years", "asset_class": "Premium", "price": 900, "img": "", "is_available": True},
        {"name": "Bowmore Sherry Cask", "category": "whisky", "region": "Scotland", "age": "12 Years", "asset_class": "Premium", "price": 850, "img": "", "is_available": True},

        # === VODKA (15) ===
        {"name": "Grey Goose VX Elite", "category": "vodka", "region": "France", "age": "N/A", "asset_class": "Premium", "price": 850, "img": "https://images.unsplash.com/photo-1550985543-f47f38aeee65?auto=format&fit=crop&w=400&q=80", "is_available": True},
        {"name": "Belvedere Pure Rye", "category": "vodka", "region": "Poland", "age": "N/A", "asset_class": "Premium", "price": 800, "img": "", "is_available": True},
        {"name": "Cîroc Snap Frost", "category": "vodka", "region": "France", "age": "N/A", "asset_class": "Premium", "price": 750, "img": "", "is_available": True},
        {"name": "Ketel One Craft Dutch", "category": "vodka", "region": "Netherlands", "age": "N/A", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "Absolut Elyx Single Estate", "category": "vodka", "region": "Sweden", "age": "N/A", "asset_class": "Premium", "price": 700, "img": "", "is_available": True},
        {"name": "Stolichnaya Elit Reserve", "category": "vodka", "region": "Latvia", "age": "N/A", "asset_class": "Rare", "price": 950, "img": "", "is_available": True},
        {"name": "Chopin Potato Vodka", "category": "vodka", "region": "Poland", "age": "N/A", "asset_class": "Premium", "price": 650, "img": "", "is_available": True},
        {"name": "Tito's Handmade Texas", "category": "vodka", "region": "USA", "age": "N/A", "asset_class": "Premium", "price": 500, "img": "", "is_available": True},
        {"name": "Haku Craft Vodka", "category": "vodka", "region": "Japan", "age": "Bamboo Filtered", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "Reyka Small Batch", "category": "vodka", "region": "Iceland", "age": "Lava Filtered", "asset_class": "Premium", "price": 550, "img": "", "is_available": True},
        {"name": "Crystal Head Canadian", "category": "vodka", "region": "Canada", "age": "N/A", "asset_class": "Rare", "price": 900, "img": "", "is_available": True},
        {"name": "Beluga Gold Line", "category": "vodka", "region": "Russia", "age": "N/A", "asset_class": "Prestige", "price": 1600, "img": "", "is_available": True},
        {"name": "Zubrowka Bison Grass", "category": "vodka", "region": "Poland", "age": "N/A", "asset_class": "Premium", "price": 450, "img": "", "is_available": True},
        {"name": "Russian Standard Platinum", "category": "vodka", "region": "Russia", "age": "N/A", "asset_class": "Premium", "price": 500, "img": "", "is_available": True},
        {"name": "Skyy Infused", "category": "vodka", "region": "USA", "age": "N/A", "asset_class": "Premium", "price": 350, "img": "", "is_available": True},

        # === TEQUILA (15) ===
        {"name": "Patrón Gran Burdeos", "category": "tequila", "region": "Mexico", "age": "Añejo", "asset_class": "Ultra Luxury", "price": 1800, "img": "https://images.unsplash.com/photo-1516535794938-6063878f08cc?auto=format&fit=crop&w=400&q=80", "is_available": True},
        {"name": "Don Julio 1942 Prestige", "category": "tequila", "region": "Mexico", "age": "Añejo", "asset_class": "Prestige", "price": 2200, "img": "", "is_available": True},
        {"name": "Don Julio Blanco Craft", "category": "tequila", "region": "Mexico", "age": "N/A", "asset_class": "Premium", "price": 900, "img": "", "is_available": True},
        {"name": "Casamigos Reposado", "category": "tequila", "region": "Mexico", "age": "Reposado", "asset_class": "Premium", "price": 950, "img": "", "is_available": True},
        {"name": "Clase Azul Reposado Cask", "category": "tequila", "region": "Mexico", "age": "Reposado", "asset_class": "Prestige", "price": 2500, "img": "", "is_available": True},
        {"name": "Herradura Ultra Añejo", "category": "tequila", "region": "Mexico", "age": "Añejo", "asset_class": "Rare", "price": 1400, "img": "", "is_available": True},
        {"name": "Jose Cuervo Reserva", "category": "tequila", "region": "Mexico", "age": "Extra Añejo", "asset_class": "Ultra Luxury", "price": 2900, "img": "", "is_available": True},
        {"name": "Espolòn Blanco Highland", "category": "tequila", "region": "Mexico", "age": "N/A", "asset_class": "Premium", "price": 550, "img": "", "is_available": True},
        {"name": "Patrón Silver Agave", "category": "tequila", "region": "Mexico", "age": "N/A", "asset_class": "Premium", "price": 800, "img": "", "is_available": True},
        {"name": "Milagro Select Barrel", "category": "tequila", "region": "Mexico", "age": "Reposado", "asset_class": "Rare", "price": 1100, "img": "", "is_available": True},
        {"name": "Teremana Small Batch", "category": "tequila", "region": "Mexico", "age": "Blanco", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "1800 Cristalino Añejo", "category": "tequila", "region": "Mexico", "age": "Añejo", "asset_class": "Rare", "price": 1200, "img": "", "is_available": True},
        {"name": "Cabo Wabo Reposado", "category": "tequila", "region": "Mexico", "age": "Reposado", "asset_class": "Premium", "price": 750, "img": "", "is_available": True},
        {"name": "Sauza Tres Generaciones", "category": "tequila", "region": "Mexico", "age": "Añejo", "asset_class": "Premium", "price": 850, "img": "", "is_available": True},
        {"name": "Cazadores Blanco", "category": "tequila", "region": "Mexico", "age": "Blanco", "asset_class": "Premium", "price": 450, "img": "", "is_available": True},

        # === GIN (15) ===
        {"name": "Hendrick's Orbium Gin", "category": "gin", "region": "Scotland", "age": "N/A", "asset_class": "Bespoke", "price": 750, "img": "https://images.unsplash.com/photo-1565694202882-9490a3de07c2?auto=format&fit=crop&w=400&q=80", "is_available": True},
        {"name": "Bombay Sapphire Craft", "category": "gin", "region": "England", "age": "Botanical Infused", "asset_class": "Premium", "price": 550, "img": "", "is_available": True},
        {"name": "Tanqueray No. Ten Select", "category": "gin", "region": "England", "age": "N/A", "asset_class": "Premium", "price": 700, "img": "", "is_available": True},
        {"name": "The Botanist Islay", "category": "gin", "region": "Scotland", "age": "22 Botanicals", "asset_class": "Rare", "price": 850, "img": "", "is_available": True},
        {"name": "Monkey 47 Black Forest", "category": "gin", "region": "Germany", "age": "47 Botanicals", "asset_class": "Rare", "price": 1300, "img": "", "is_available": True},
        {"name": "Beefeater 24 Cask", "category": "gin", "region": "England", "age": "N/A", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "Roku Japanese Botanical", "category": "gin", "region": "Japan", "age": "6 Sakura Blend", "asset_class": "Premium", "price": 650, "img": "", "is_available": True},
        {"name": "Plymouth English Dry", "category": "gin", "region": "England", "age": "N/A", "asset_class": "Premium", "price": 500, "img": "", "is_available": True},
        {"name": "Aviation American Batch", "category": "gin", "region": "USA", "age": "N/A", "asset_class": "Premium", "price": 580, "img": "", "is_available": True},
        {"name": "Sipsmith London Dry", "category": "gin", "region": "England", "age": "N/A", "asset_class": "Premium", "price": 620, "img": "", "is_available": True},
        {"name": "Ford's London Botanical", "category": "gin", "region": "England", "age": "N/A", "asset_class": "Premium", "price": 480, "img": "", "is_available": True},
        {"name": "Drumshanbo Gunpowder Irish", "category": "gin", "region": "Ireland", "age": "Slow Distilled", "asset_class": "Rare", "price": 800, "img": "", "is_available": True},
        {"name": "Martin Miller's Iceland Water", "category": "gin", "region": "England", "age": "N/A", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "Malfy Con Arancia", "category": "gin", "region": "Italy", "age": "Blood Orange", "asset_class": "Premium", "price": 580, "img": "", "is_available": True},
        {"name": "Caorunn Speyside Small", "category": "gin", "region": "Scotland", "age": "N/A", "asset_class": "Premium", "price": 640, "img": "", "is_available": True},

        # === RUM (10) ===
        {"name": "Zacapa Centenario XO", "category": "wine", "region": "Guatemala", "age": "Solera System", "asset_class": "Prestige", "price": 1450, "img": "", "is_available": True},
        {"name": "Diplomatico Reserva Exclusiva", "category": "wine", "region": "Venezuela", "age": "12 Years", "asset_class": "Premium", "price": 850, "img": "", "is_available": True},
        {"name": "Mount Gay Black Barrel", "category": "wine", "region": "Barbados", "age": "N/A", "asset_class": "Premium", "price": 680, "img": "", "is_available": True},
        {"name": "Appleton Estate Rare Cask", "category": "wine", "region": "Jamaica", "age": "12 Years", "asset_class": "Premium", "price": 720, "img": "", "is_available": True},
        {"name": "Havana Club Añejo 7", "category": "wine", "region": "Cuba", "age": "7 Years", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "Bacardi Gran Reserva", "category": "wine", "region": "Puerto Rico", "age": "8 Years", "asset_class": "Premium", "price": 550, "img": "", "is_available": True},
        {"name": "Flor de Caña Centenario", "category": "wine", "region": "Nicaragua", "age": "12 Years", "asset_class": "Premium", "price": 620, "img": "", "is_available": True},
        {"name": "Captain Morgan Private Stock", "category": "wine", "region": "Jamaica", "age": "Spiced", "asset_class": "Premium", "price": 480, "img": "", "is_available": True},
        {"name": "Ron del Barrilito Three Star", "category": "wine", "region": "Puerto Rico", "age": "N/A", "asset_class": "Rare", "price": 950, "img": "", "is_available": True},
        {"name": "Gosling's Black Seal", "category": "wine", "region": "Bermuda", "age": "N/A", "asset_class": "Premium", "price": 400, "img": "", "is_available": True},

        # === WINE & CHAMPAGNE (20) ===
        {"name": "Dom Pérignon Vintage Champagne", "category": "wine", "region": "France", "age": "2012 Vintage", "asset_class": "Prestige Vintage", "price": 3200, "img": "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=400&q=80", "is_available": True},
        {"name": "Veuve Clicquot Yellow Label", "category": "wine", "region": "France", "age": "N/A", "asset_class": "Premium", "price": 1400, "img": "", "is_available": True},
        {"name": "Moët & Chandon Brut Imperial", "category": "wine", "region": "France", "age": "N/A", "asset_class": "Premium", "price": 1300, "img": "", "is_available": True},
        {"name": "Krug Grande Cuvée Champagne", "category": "wine", "region": "France", "age": "N/A", "asset_class": "Prestige", "price": 4500, "img": "", "is_available": True},
        {"name": "Cristal Louis Roederer", "category": "wine", "region": "France", "age": "Prestige Vintage", "asset_class": "Prestige", "price": 4200, "img": "", "is_available": True},
        {"name": "Ruinart Blanc de Blancs", "category": "wine", "region": "France", "age": "N/A", "asset_class": "Rare", "price": 1800, "img": "", "is_available": True},
        {"name": "Penfolds Grange Syrah", "category": "wine", "region": "Australia", "age": "Collector Vintage", "asset_class": "Prestige", "price": 3900, "img": "", "is_available": True},
        {"name": "Opus One Red Blend", "category": "wine", "region": "USA", "age": "Napa Valley Vintage", "asset_class": "Prestige", "price": 3600, "img": "", "is_available": True},
        {"name": "Chateau Margaux Bordeaux", "category": "wine", "region": "France", "age": "Grand Cru Classé", "asset_class": "Prestige", "price": 4400, "img": "", "is_available": True},
        {"name": "Sassicaia Super Tuscan", "category": "wine", "region": "Italy", "age": "Bolgheri Vintage", "asset_class": "Prestige", "price": 3500, "img": "", "is_available": True},
        {"name": "Tignanello Toscana IGT", "category": "wine", "region": "Italy", "age": "Sangiovese Blend", "asset_class": "Rare", "price": 1900, "img": "", "is_available": True},
        {"name": "Silver Oak Cabernet Sauvignon", "category": "wine", "region": "USA", "age": "Alexander Valley", "asset_class": "Rare", "price": 1600, "img": "", "is_available": True},
        {"name": "Whispering Angel Rosé", "category": "wine", "region": "France", "age": "Provence Rosé", "asset_class": "Premium", "price": 750, "img": "", "is_available": True},
        {"name": "Cloudy Bay Sauvignon Blanc", "category": "wine", "region": "New Zealand", "age": "Marlborough Reserve", "asset_class": "Premium", "price": 850, "img": "", "is_available": True},
        {"name": "Meiomi Premium Pinot Noir", "category": "wine", "region": "USA", "age": "California Coast", "asset_class": "Premium", "price": 600, "img": "", "is_available": True},
        {"name": "Ruffino Riserva Chianti Classico", "category": "wine", "region": "Italy", "age": "Riserva", "asset_class": "Premium", "price": 800, "img": "", "is_available": True},
        {"name": "Veuve Clicquot Rosé Champagne", "category": "wine", "region": "France", "age": "N/A", "asset_class": "Rare", "price": 1650, "img": "", "is_available": True},
        {"name": "Bollinger Special Cuvée Brut", "category": "wine", "region": "France", "age": "N/A", "asset_class": "Rare", "price": 1550, "img": "", "is_available": True},
        {"name": "Dom Pérignon Rosé Vintage", "category": "wine", "region": "France", "age": "Reserve Cuvée", "asset_class": "Prestige", "price": 4800, "img": "", "is_available": True},
        {"name": "Laurent-Perrier Cuvée Rosé", "category": "wine", "region": "France", "age": "N/A", "asset_class": "Rare", "price": 1850, "img": "", "is_available": True}
    ]

    for b in brands:
        LiquorBrand.objects.create(**b)

    print("Seeding Lawn Bookings...")
    LawnBooking.objects.create(
        guest_name="Rahul Sharma",
        phone_number="+91 98765 43210",
        event_date=date(2026, 11, 20),
        event_type="marriage",
        guest_count=500,
        is_ac=True,
        rooms_allotted=8,
        estimated_total=210000
    )
    LawnBooking.objects.create(
        guest_name="Karan Malhotra",
        phone_number="+91 91234 56789",
        event_date=date(2026, 8, 15),
        event_type="birthday",
        guest_count=150,
        is_ac=False,
        rooms_allotted=2,
        estimated_total=42500
    )

    print("Seeding Restaurant Reservations...")
    RestaurantReservation.objects.create(
        guest_name="Aditya Patil",
        phone_number="+91 88888 77777",
        total_covers="4",
        target_date=date(2026, 6, 10),
        ordered_items="Nagpuri Tarri Poha Arancini (x2), Saoji Spiced Paneer Tikka (x1)"
    )
    RestaurantReservation.objects.create(
        guest_name="Neha Deshmukh",
        phone_number="+91 77777 66666",
        total_covers="2",
        target_date=date(2026, 6, 11),
        ordered_items="Authentic Saoji Paneer Handi (x1), Chapati / Roti Cask (x4), Nagpur Orange Blossom Cooler (x2)"
    )

    print("Seeding Bar Orders...")
    BarOrder.objects.create(
        guest_name="Vikram Malhotra",
        phone_number="+91 99999 88888",
        item_name="Macallan Amber Reserve",
        order_type="pour"
    )
    BarOrder.objects.create(
        guest_name="Karan Johar",
        phone_number="+91 95555 44444",
        item_name="Executive Lounge Package",
        order_type="pack"
    )

    print("Database Seeded Successfully with 100 Premium Brands!")

if __name__ == "__main__":
    seed_all()
