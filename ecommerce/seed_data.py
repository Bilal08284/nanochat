import sys
sys.path.insert(0, '/vercel/sandbox/ecommerce')

from app.database import SessionLocal, engine
from app import models

models.Base.metadata.create_all(bind=engine)

def seed_products():
    db = SessionLocal()
    
    existing_products = db.query(models.Product).count()
    if existing_products > 0:
        print(f"Database already has {existing_products} products. Skipping seed.")
        db.close()
        return
    
    products = [
        {
            "name": "Wireless Bluetooth Headphones",
            "description": "Premium noise-cancelling headphones with 30-hour battery life. Crystal clear sound quality and comfortable design for all-day wear.",
            "price": 89.99,
            "category": "Electronics",
            "image_url": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
            "stock": 50
        },
        {
            "name": "Smart Watch Pro",
            "description": "Advanced fitness tracking, heart rate monitoring, and smartphone notifications. Water-resistant with 7-day battery life.",
            "price": 299.99,
            "category": "Electronics",
            "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
            "stock": 30
        },
        {
            "name": "Laptop Stand Aluminum",
            "description": "Ergonomic laptop stand with adjustable height. Compatible with all laptop sizes. Improves posture and reduces neck strain.",
            "price": 49.99,
            "category": "Electronics",
            "image_url": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
            "stock": 100
        },
        {
            "name": "Mechanical Gaming Keyboard",
            "description": "RGB backlit mechanical keyboard with customizable keys. Perfect for gaming and typing. Durable switches rated for 50 million keystrokes.",
            "price": 129.99,
            "category": "Electronics",
            "image_url": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop",
            "stock": 45
        },
        {
            "name": "Classic Denim Jacket",
            "description": "Timeless denim jacket with a modern fit. Made from premium cotton denim. Perfect for layering in any season.",
            "price": 79.99,
            "category": "Fashion",
            "image_url": "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop",
            "stock": 60
        },
        {
            "name": "Running Shoes Ultra Comfort",
            "description": "Lightweight running shoes with advanced cushioning technology. Breathable mesh upper and responsive sole for maximum comfort.",
            "price": 119.99,
            "category": "Sports",
            "image_url": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
            "stock": 75
        },
        {
            "name": "Yoga Mat Premium",
            "description": "Extra thick yoga mat with non-slip surface. Eco-friendly materials, perfect for yoga, pilates, and floor exercises.",
            "price": 39.99,
            "category": "Sports",
            "image_url": "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
            "stock": 120
        },
        {
            "name": "Stainless Steel Water Bottle",
            "description": "Insulated water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof design.",
            "price": 29.99,
            "category": "Sports",
            "image_url": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop",
            "stock": 200
        },
        {
            "name": "Minimalist Backpack",
            "description": "Sleek and functional backpack with laptop compartment. Water-resistant fabric and multiple pockets for organization.",
            "price": 69.99,
            "category": "Fashion",
            "image_url": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
            "stock": 80
        },
        {
            "name": "Ceramic Coffee Mug Set",
            "description": "Set of 4 handcrafted ceramic mugs. Microwave and dishwasher safe. Perfect for coffee, tea, or hot chocolate.",
            "price": 34.99,
            "category": "Home",
            "image_url": "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop",
            "stock": 150
        },
        {
            "name": "Scented Candle Collection",
            "description": "Set of 3 premium soy wax candles with natural fragrances. Long-lasting burn time of 40+ hours each.",
            "price": 44.99,
            "category": "Home",
            "image_url": "https://images.unsplash.com/photo-1602874801006-e24b3e7c3c5e?w=500&h=500&fit=crop",
            "stock": 90
        },
        {
            "name": "Throw Pillow Set",
            "description": "Set of 2 decorative throw pillows with removable covers. Soft and comfortable, adds style to any room.",
            "price": 39.99,
            "category": "Home",
            "image_url": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500&h=500&fit=crop",
            "stock": 110
        },
        {
            "name": "The Art of Programming",
            "description": "Comprehensive guide to modern programming practices. Perfect for beginners and experienced developers alike.",
            "price": 49.99,
            "category": "Books",
            "image_url": "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&h=500&fit=crop",
            "stock": 200
        },
        {
            "name": "Mindfulness Journal",
            "description": "Guided journal for daily reflection and mindfulness practice. Premium paper quality with inspiring prompts.",
            "price": 24.99,
            "category": "Books",
            "image_url": "https://images.unsplash.com/photo-1517842645767-c639042777db?w=500&h=500&fit=crop",
            "stock": 180
        },
        {
            "name": "Wireless Mouse Ergonomic",
            "description": "Comfortable ergonomic mouse with precision tracking. Wireless connectivity and long battery life.",
            "price": 34.99,
            "category": "Electronics",
            "image_url": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
            "stock": 95
        },
        {
            "name": "Portable Phone Charger",
            "description": "High-capacity 20000mAh power bank with fast charging. Charges multiple devices simultaneously.",
            "price": 39.99,
            "category": "Electronics",
            "image_url": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop",
            "stock": 130
        },
        {
            "name": "Cotton T-Shirt Pack",
            "description": "Pack of 3 premium cotton t-shirts. Soft, breathable, and perfect for everyday wear. Available in multiple colors.",
            "price": 44.99,
            "category": "Fashion",
            "image_url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
            "stock": 200
        },
        {
            "name": "Resistance Bands Set",
            "description": "Set of 5 resistance bands with different strength levels. Perfect for home workouts and physical therapy.",
            "price": 29.99,
            "category": "Sports",
            "image_url": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&h=500&fit=crop",
            "stock": 140
        },
        {
            "name": "LED Desk Lamp",
            "description": "Adjustable LED desk lamp with multiple brightness levels. Energy-efficient and eye-friendly lighting.",
            "price": 54.99,
            "category": "Home",
            "image_url": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
            "stock": 70
        },
        {
            "name": "Cookbook: Healthy Meals",
            "description": "Collection of 100+ healthy and delicious recipes. Beautiful photography and easy-to-follow instructions.",
            "price": 34.99,
            "category": "Books",
            "image_url": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=500&fit=crop",
            "stock": 160
        }
    ]
    
    for product_data in products:
        product = models.Product(**product_data)
        db.add(product)
    
    db.commit()
    print(f"Successfully seeded {len(products)} products!")
    db.close()

if __name__ == "__main__":
    seed_products()
