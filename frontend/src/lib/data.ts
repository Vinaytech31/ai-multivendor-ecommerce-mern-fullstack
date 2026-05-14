export const categories = [
  {
    id: "fashion",
    name: "Fashion",
    icon: "Shirt",
    slug: "fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Men Clothing", count: 1240, slug: "men-clothing" },
      { name: "Women Clothing", count: 2150, slug: "women-clothing" },
      { name: "Kids Wear", count: 850, slug: "kids-wear" },
      { name: "Footwear", count: 1400, slug: "footwear", badge: "Trending" },
      { name: "Watches", count: 620, slug: "watches" },
      { name: "Sunglasses", count: 480, slug: "sunglasses" },
      { name: "Bags", count: 930, slug: "bags" },
      { name: "Jewelry", count: 1100, slug: "jewelry" },
      { name: "Ethnic Wear", count: 1450, slug: "ethnic-wear" },
      { name: "Winter Wear", count: 520, slug: "winter-wear", badge: "New" },
    ]
  },
  {
    id: "electronics",
    name: "Electronics",
    icon: "Smartphone",
    slug: "electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Mobiles", count: 890, slug: "mobiles", badge: "Hot" },
      { name: "Laptops", count: 450, slug: "laptops" },
      { name: "Tablets", count: 320, slug: "tablets" },
      { name: "Smart Watches", count: 540, slug: "smart-watches", badge: "Trending" },
      { name: "Headphones", count: 720, slug: "headphones" },
      { name: "Cameras", count: 210, slug: "cameras" },
      { name: "TVs", count: 380, slug: "tvs" },
      { name: "Gaming Consoles", count: 150, slug: "gaming-consoles" },
      { name: "Accessories", count: 2100, slug: "accessories" },
      { name: "Power Banks", count: 420, slug: "power-banks" },
    ]
  },
  {
    id: "home-furniture",
    name: "Home & Furniture",
    icon: "Sofa",
    slug: "home-furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Sofas", count: 340, slug: "sofas" },
      { name: "Beds", count: 280, slug: "beds" },
      { name: "Dining Tables", count: 190, slug: "dining-tables" },
      { name: "Chairs", count: 450, slug: "chairs" },
      { name: "Wardrobes", count: 210, slug: "wardrobes" },
      { name: "Kitchen Tools", count: 1200, slug: "kitchen-tools", badge: "Sale" },
      { name: "Home Decor", count: 3400, slug: "home-decor" },
      { name: "Lighting", count: 890, slug: "lighting" },
      { name: "Curtains", count: 560, slug: "curtains" },
      { name: "Storage", count: 780, slug: "storage" },
    ]
  },
  {
    id: "beauty",
    name: "Beauty",
    icon: "Sparkles",
    slug: "beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Makeup", count: 2100, slug: "makeup" },
      { name: "Skincare", count: 1850, slug: "skincare", badge: "Trending" },
      { name: "Haircare", count: 940, slug: "haircare" },
      { name: "Perfumes", count: 620, slug: "perfumes" },
      { name: "Men's Grooming", count: 480, slug: "mens-grooming" },
      { name: "Tools & Brushes", count: 1100, slug: "tools-brushes" },
    ]
  },
  {
    id: "grocery",
    name: "Grocery",
    icon: "ShoppingBasket",
    slug: "grocery",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Fruits", count: 180, slug: "fruits" },
      { name: "Vegetables", count: 220, slug: "vegetables" },
      { name: "Dairy", count: 150, slug: "dairy" },
      { name: "Snacks", count: 890, slug: "snacks" },
      { name: "Beverages", count: 640, slug: "beverages" },
      { name: "Rice & Atta", count: 120, slug: "rice-atta" },
      { name: "Oils", count: 90, slug: "oils" },
      { name: "Frozen Food", count: 320, slug: "frozen-food" },
    ]
  },
  {
    id: "books",
    name: "Books",
    icon: "BookOpen",
    slug: "books",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Education", count: 1500, slug: "education" },
      { name: "Novels", count: 4200, slug: "novels", badge: "Trending" },
      { name: "Self Help", count: 850, slug: "self-help" },
      { name: "Kids Books", count: 1200, slug: "kids-books" },
      { name: "Competitive Exams", count: 600, slug: "competitive-exams" },
      { name: "Comics", count: 940, slug: "comics" },
    ]
  },
  {
    id: "sports",
    name: "Sports",
    icon: "Dumbbell",
    slug: "sports",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Gym Equipment", count: 450, slug: "gym-equipment" },
      { name: "Cricket", count: 320, slug: "cricket" },
      { name: "Football", count: 280, slug: "football" },
      { name: "Badminton", count: 190, slug: "badminton" },
      { name: "Cycling", count: 410, slug: "cycling" },
      { name: "Yoga", count: 520, slug: "yoga", badge: "Trending" },
    ]
  },
  {
    id: "automotive",
    name: "Automotive",
    icon: "Car",
    slug: "automotive",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&auto=format&fit=crop&q=60",
    subcategories: [
      { name: "Bike Accessories", count: 840, slug: "bike-accessories" },
      { name: "Car Care", count: 1100, slug: "car-care" },
      { name: "Helmets", count: 360, slug: "helmets", badge: "Must Have" },
      { name: "Oils", count: 250, slug: "oils" },
      { name: "Tyres", count: 180, slug: "tyres" },
    ]
  }
];
