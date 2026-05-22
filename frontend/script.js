/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   PREFERRA â€” Frontend with Backend Integration
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

// â”€â”€â”€ API CONFIGURATION â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const API_URL = 'http://localhost:5000/api';
let sessionId = localStorage.getItem('preferraSessionId');
let currentUserId = null;
let currentUser = null;
const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0
});

function formatPrice(value) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '₹0';
  return `₹${inrFormatter.format(Math.round(amount))}`;
}

// Fetch wrapper with consistent success/error responses
async function apiCall(endpoint, method = 'GET', body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };

  if (body) options.body = JSON.stringify(body);

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.warn('API Error:', data.error);
      return {
        success: false,
        error: data.error || data.message || 'Request failed',
        status: response.status
      };
    }
    return data;
  } catch (error) {
    console.warn('Network error:', error.message);
    return {
      success: false,
      error: 'Unable to connect to the server. Please make sure the backend is running.',
      isNetworkError: true
    };
  }
}

// Fetch dynamic product images without replacing the rest of the product data.
async function hydrateProductImages() {
  const imageResponse = await apiCall('/images', 'POST', {
    products: products.map(product => product.name)
  });

  if (!imageResponse?.data?.length) return;

  const genericFallbackImage = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';

  const imageMap = new Map(
    imageResponse.data.map(item => [item.name, item.image])
  );

  products = products.map(product => ({
    ...product,
    image: imageMap.get(product.name) && imageMap.get(product.name) !== genericFallbackImage
      ? imageMap.get(product.name)
      : product.image
  }));

  filteredProducts = [...products];
}

// â”€â”€â”€ LOCAL PRODUCT DATA (Fallback) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let products = [
  // Electronics
  { id: 1, name: "Apple MacBook Air M2", category: "Electronics", price: 89999, originalPrice: 119999, rating: 4.9, reviews: 2341, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 2, name: "Sony WH-1000XM5 Headphones", category: "Electronics", price: 24999, originalPrice: 34999, rating: 4.8, reviews: 5678, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 3, name: "iPhone 15 Pro Max", category: "Electronics", price: 134999, originalPrice: 159999, rating: 4.9, reviews: 8921, image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 4, name: "Samsung 4K Smart TV 55\"", category: "Electronics", price: 54999, originalPrice: 79999, rating: 4.6, reviews: 3245, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=500&q=80", badge: "sale", trending: false, recommended: true },
  { id: 5, name: "iPad Pro 12.9\"", category: "Electronics", price: 79999, originalPrice: 99999, rating: 4.8, reviews: 6234, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 6, name: "DJI Air 3 Drone", category: "Electronics", price: 109999, originalPrice: 149999, rating: 4.7, reviews: 4521, image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=500&q=80", badge: "new", trending: true, recommended: false },
  { id: 7, name: "Canon EOS R5 Camera", category: "Electronics", price: 329999, originalPrice: 399999, rating: 4.9, reviews: 3421, image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 8, name: "Samsung Galaxy Watch 6", category: "Electronics", price: 24999, originalPrice: 34999, rating: 4.6, reviews: 7890, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", badge: "sale", trending: false, recommended: true },
  { id: 9, name: "Microsoft Surface Laptop 6", category: "Electronics", price: 129999, originalPrice: 159999, rating: 4.7, reviews: 5345, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 10, name: "LG OLED C3 TV 65\"", category: "Electronics", price: 199999, originalPrice: 279999, rating: 4.8, reviews: 4123, image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&q=80", badge: "sale", trending: true, recommended: false },
  { id: 11, name: "Bose QuietComfort 45", category: "Electronics", price: 34999, originalPrice: 49999, rating: 4.6, reviews: 6234, image: "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&q=80", badge: "hot", trending: false, recommended: true },
  { id: 12, name: "GoPro Hero 12", category: "Electronics", price: 44999, originalPrice: 59999, rating: 4.7, reviews: 5678, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 13, name: "Nintendo Switch Pro", category: "Electronics", price: 32999, originalPrice: 45999, rating: 4.6, reviews: 8234, image: "https://images.unsplash.com/photo-1538481143235-b7ad438af126?w=500&q=80", badge: "sale", trending: true, recommended: false },
  { id: 14, name: "Amazon Echo Show 15", category: "Electronics", price: 24999, originalPrice: 34999, rating: 4.5, reviews: 4521, image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&q=80", badge: "hot", trending: false, recommended: true },
  { id: 15, name: "Pixel 8 Pro", category: "Electronics", price: 79999, originalPrice: 99999, rating: 4.8, reviews: 7654, image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&q=80", badge: "new", trending: true, recommended: true },
  // Fashion
  { id: 16, name: "Nike Air Max 270 Sneakers", category: "Fashion", price: 12999, originalPrice: 15999, rating: 4.7, reviews: 8765, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 17, name: "Adidas Ultraboost 23", category: "Fashion", price: 14999, originalPrice: 18999, rating: 4.6, reviews: 6543, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80", badge: "sale", trending: true, recommended: false },
  { id: 18, name: "Puma RS-X", category: "Fashion", price: 8999, originalPrice: 11999, rating: 4.5, reviews: 5123, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 19, name: "Levi's 501 Jeans", category: "Fashion", price: 3999, originalPrice: 5499, rating: 4.7, reviews: 9234, image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 20, name: "Tommy Hilfiger Polo Shirt", category: "Fashion", price: 2999, originalPrice: 4499, rating: 4.6, reviews: 4567, image: "https://images.unsplash.com/photo-1541151853244-d6b4b4b8c7f8?w=500&q=80", badge: "sale", trending: false, recommended: true },
  { id: 21, name: "Zara Black Leather Jacket", category: "Fashion", price: 9999, originalPrice: 13999, rating: 4.8, reviews: 7890, image: "https://images.unsplash.com/photo-1595777707191-cd94700e683d?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 22, name: "H&M White T-Shirt", category: "Fashion", price: 999, originalPrice: 1499, rating: 4.5, reviews: 6234, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", badge: "hot", trending: false, recommended: false },
  { id: 23, name: "Nike Dunk Low Retro", category: "Fashion", price: 10999, originalPrice: 14999, rating: 4.7, reviews: 8765, image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 24, name: "Calvin Klein Jeans", category: "Fashion", price: 5999, originalPrice: 7999, rating: 4.6, reviews: 5432, image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&q=80", badge: "new", trending: true, recommended: false },
  { id: 25, name: "Gucci Sunglasses", category: "Fashion", price: 19999, originalPrice: 29999, rating: 4.8, reviews: 4321, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80", badge: "hot", trending: false, recommended: true },
  { id: 26, name: "Louis Vuitton Belt", category: "Fashion", price: 24999, originalPrice: 34999, rating: 4.9, reviews: 3456, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 27, name: "Burberry Trench Coat", category: "Fashion", price: 89999, originalPrice: 129999, rating: 4.7, reviews: 2345, image: "https://images.unsplash.com/photo-1539533057666-fc6e612c4b1a?w=500&q=80", badge: "new", trending: true, recommended: false },
  { id: 28, name: "Supreme Box Logo Hoodie", category: "Fashion", price: 34999, originalPrice: 49999, rating: 4.8, reviews: 6789, image: "https://images.unsplash.com/photo-1556821552-9f6db3fc3fdf?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 29, name: "Ralph Lauren Polo", category: "Fashion", price: 4999, originalPrice: 6999, rating: 4.6, reviews: 7654, image: "https://images.unsplash.com/photo-1541151853244-d6b4b4b8c7f8?w=500&q=80", badge: "sale", trending: false, recommended: true },
  { id: 30, name: "Gap Denim Jacket", category: "Fashion", price: 6999, originalPrice: 9999, rating: 4.5, reviews: 5234, image: "https://images.unsplash.com/photo-1495777709341-8cef07b6f37b?w=500&q=80", badge: "new", trending: true, recommended: false },
  // Home & Kitchen
  { id: 31, name: "Dyson V15 Vacuum", category: "Home & Kitchen", price: 74999, originalPrice: 99999, rating: 4.8, reviews: 6234, image: "https://images.unsplash.com/photo-1600972340473-7fc7a8381e4a?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 32, name: "InstantPot Duo Pro", category: "Home & Kitchen", price: 9999, originalPrice: 14999, rating: 4.7, reviews: 8765, image: "https://images.unsplash.com/photo-1556231307556-eaa5e36d1bcv?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 33, name: "Nespresso Machine", category: "Home & Kitchen", price: 19999, originalPrice: 29999, rating: 4.6, reviews: 5432, image: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 34, name: "Philips Air Fryer", category: "Home & Kitchen", price: 7999, originalPrice: 11999, rating: 4.7, reviews: 7654, image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 35, name: "Vitamix Blender", category: "Home & Kitchen", price: 24999, originalPrice: 34999, rating: 4.8, reviews: 4321, image: "https://images.unsplash.com/photo-1584622614875-e62069b5bfaf?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 36, name: "KitchenAid Stand Mixer", category: "Home & Kitchen", price: 34999, originalPrice: 49999, rating: 4.9, reviews: 3456, image: "https://images.unsplash.com/photo-1578509050133-e5f57e056ee8?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 37, name: "LG Washing Machine", category: "Home & Kitchen", price: 49999, originalPrice: 69999, rating: 4.7, reviews: 6234, image: "https://images.unsplash.com/photo-1584557566189-48ac94ce9b51?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 38, name: "Bosch Dishwasher", category: "Home & Kitchen", price: 54999, originalPrice: 79999, rating: 4.6, reviews: 5123, image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 39, name: "Samsung Refrigerator", category: "Home & Kitchen", price: 89999, originalPrice: 129999, rating: 4.8, reviews: 4234, image: "https://images.unsplash.com/photo-1418515905118-07590f69a1a6?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 40, name: "Induction Cooktop", category: "Home & Kitchen", price: 12999, originalPrice: 17999, rating: 4.5, reviews: 6789, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 41, name: "Tefal Cookware Set", category: "Home & Kitchen", price: 4999, originalPrice: 6999, rating: 4.6, reviews: 7654, image: "https://images.unsplash.com/photo-1578987280671-19e549f2a52f?w=500&q=80", badge: "hot", trending: false, recommended: false },
  { id: 42, name: "Le Creuset Dutch Oven", category: "Home & Kitchen", price: 19999, originalPrice: 29999, rating: 4.9, reviews: 3456, image: "https://images.unsplash.com/photo-1584269600464-37c1a5d4c30b?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 43, name: "Cutting Board Set", category: "Home & Kitchen", price: 2999, originalPrice: 4499, rating: 4.5, reviews: 5234, image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500&q=80", badge: "sale", trending: false, recommended: false },
  { id: 44, name: "Knife Block Set", category: "Home & Kitchen", price: 8999, originalPrice: 12999, rating: 4.7, reviews: 4123, image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 45, name: "Pasta Maker Machine", category: "Home & Kitchen", price: 6999, originalPrice: 9999, rating: 4.6, reviews: 6432, image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=500&q=80", badge: "new", trending: true, recommended: false },
  // Sports
  { id: 46, name: "Peloton Bike+", category: "Sports", price: 199999, originalPrice: 249999, rating: 4.8, reviews: 3234, image: "https://images.unsplash.com/photo-1476480862245-c5b27658c0f5?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 47, name: "TRX Suspension Kit", category: "Sports", price: 14999, originalPrice: 19999, rating: 4.7, reviews: 5678, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 48, name: "Yoga Mat Premium", category: "Sports", price: 3999, originalPrice: 5499, rating: 4.6, reviews: 7234, image: "https://images.unsplash.com/photo-1593437317802-0ff922d572f2?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 49, name: "Adjustable Dumbbells", category: "Sports", price: 24999, originalPrice: 34999, rating: 4.8, reviews: 4321, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 50, name: "Treadmill Pro", category: "Sports", price: 89999, originalPrice: 129999, rating: 4.7, reviews: 2345, image: "https://images.unsplash.com/photo-1533821437271-3be7ae6de3f5?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 51, name: "Fitbit Charge 6", category: "Sports", price: 14999, originalPrice: 19999, rating: 4.6, reviews: 6543, image: "https://images.unsplash.com/photo-1575311373937-040b3e6e1aaad?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 52, name: "Garmin smartwatch", category: "Sports", price: 34999, originalPrice: 49999, rating: 4.8, reviews: 3456, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 53, name: "Boxing Gloves Pro", category: "Sports", price: 7999, originalPrice: 11999, rating: 4.5, reviews: 5432, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80", badge: "hot", trending: false, recommended: false },
  { id: 54, name: "Jump Rope Elite", category: "Sports", price: 1999, originalPrice: 2999, rating: 4.6, reviews: 6789, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 55, name: "Kettlebell Set", category: "Sports", price: 9999, originalPrice: 14999, rating: 4.7, reviews: 4123, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80", badge: "sale", trending: true, recommended: false },
  { id: 56, name: "Resistance Bands", category: "Sports", price: 2999, originalPrice: 4499, rating: 4.5, reviews: 8234, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80", badge: "hot", trending: false, recommended: true },
  { id: 57, name: "Ab Wheel Roller", category: "Sports", price: 1499, originalPrice: 2499, rating: 4.6, reviews: 5234, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 58, name: "Foam Roller", category: "Sports", price: 1999, originalPrice: 3499, rating: 4.7, reviews: 6432, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80", badge: "sale", trending: false, recommended: false },
  { id: 59, name: "Speed Agility Ladder", category: "Sports", price: 2499, originalPrice: 3999, rating: 4.5, reviews: 4321, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 60, name: "Punching Bag Heavy", category: "Sports", price: 19999, originalPrice: 29999, rating: 4.8, reviews: 3234, image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80", badge: "new", trending: true, recommended: false },
  // Beauty
  { id: 61, name: "Dyson Supersonic Hair Dryer", category: "Beauty", price: 34999, originalPrice: 49999, rating: 4.8, reviews: 5234, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b3f7?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 62, name: "GHD Straightener", category: "Beauty", price: 14999, originalPrice: 19999, rating: 4.7, reviews: 6543, image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 63, name: "Nars Blush Set", category: "Beauty", price: 8999, originalPrice: 12999, rating: 4.6, reviews: 4234, image: "https://images.unsplash.com/photo-1596462502278-af80730bffd5?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 64, name: "MAC Lipstick Collection", category: "Beauty", price: 2999, originalPrice: 4499, rating: 4.7, reviews: 8765, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 65, name: "Charlotte Tilbury Palette", category: "Beauty", price: 6999, originalPrice: 9999, rating: 4.8, reviews: 5234, image: "https://images.unsplash.com/photo-1596462502278-af80730bffd5?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 66, name: "FOREO UFO Mask", category: "Beauty", price: 9999, originalPrice: 14999, rating: 4.6, reviews: 6432, image: "https://images.unsplash.com/photo-1570529776999-4abc6611a4f7?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 67, name: "SK-II Facial Treatment", category: "Beauty", price: 24999, originalPrice: 34999, rating: 4.9, reviews: 3456, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 68, name: "EstÃ©e Lauder Eye Cream", category: "Beauty", price: 6999, originalPrice: 9999, rating: 4.7, reviews: 7654, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "hot", trending: false, recommended: false },
  { id: 69, name: "La Roche Posay Sunscreen", category: "Beauty", price: 1999, originalPrice: 2999, rating: 4.6, reviews: 8234, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 70, name: "Clarisonic Brush", category: "Beauty", price: 8999, originalPrice: 12999, rating: 4.5, reviews: 5432, image: "https://images.unsplash.com/photo-1596462502278-af80730bffd5?w=500&q=80", badge: "sale", trending: true, recommended: false },
  { id: 71, name: "Tatcha Moisturizer", category: "Beauty", price: 7999, originalPrice: 11999, rating: 4.8, reviews: 4321, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "hot", trending: false, recommended: true },
  { id: 72, name: "Olay Regenerist Serum", category: "Beauty", price: 3999, originalPrice: 5999, rating: 4.6, reviews: 9876, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 73, name: "COSRX Snail Mucin", category: "Beauty", price: 1299, originalPrice: 1999, rating: 4.7, reviews: 6543, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "sale", trending: false, recommended: false },
  { id: 74, name: "Bioderma Micellar Water", category: "Beauty", price: 799, originalPrice: 1299, rating: 4.5, reviews: 7234, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 75, name: "CeraVe Cleanser", category: "Beauty", price: 1599, originalPrice: 2499, rating: 4.6, reviews: 8765, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&q=80", badge: "new", trending: true, recommended: false },
  // Books
  { id: 76, name: "The Midnight Library", category: "Books", price: 499, originalPrice: 699, rating: 4.8, reviews: 12345, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 77, name: "Atomic Habits", category: "Books", price: 349, originalPrice: 499, rating: 4.9, reviews: 15678, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 78, name: "The Silent Patient", category: "Books", price: 429, originalPrice: 599, rating: 4.7, reviews: 9876, image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=500&q=80", badge: "new", trending: true, recommended: false },
  { id: 79, name: "Educated by Tara Westover", category: "Books", price: 549, originalPrice: 749, rating: 4.8, reviews: 8234, image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500&q=80", badge: "sale", trending: false, recommended: true },
  { id: 80, name: "The Thursday Murder Club", category: "Books", price: 479, originalPrice: 649, rating: 4.6, reviews: 7654, image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 81, name: "Daisy Jones & The Six", category: "Books", price: 399, originalPrice: 549, rating: 4.5, reviews: 6543, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=500&q=80", badge: "new", trending: false, recommended: false },
  { id: 82, name: "The Seven Husbands", category: "Books", price: 449, originalPrice: 619, rating: 4.7, reviews: 8765, image: "https://images.unsplash.com/photo-1526243741027-444d633d7365?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 83, name: "Verity by Colleen Hoover", category: "Books", price: 379, originalPrice: 529, rating: 4.8, reviews: 14321, image: "https://images.unsplash.com/photo-1511108690759-009324a90311?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 84, name: "It Ends with Us", category: "Books", price: 429, originalPrice: 599, rating: 4.7, reviews: 12345, image: "https://images.unsplash.com/photo-1521056787327-7c1f52f44b7b?w=500&q=80", badge: "new", trending: false, recommended: false },
  { id: 85, name: "Piranesi by Susanna Clarke", category: "Books", price: 519, originalPrice: 699, rating: 4.6, reviews: 4321, image: "https://images.unsplash.com/photo-1514894786521-3b80afeb4a4c?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 86, name: "Mexican Gothic", category: "Books", price: 459, originalPrice: 649, rating: 4.5, reviews: 6789, image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&q=80", badge: "hot", trending: false, recommended: false },
  { id: 87, name: "The Invisible Life of Addie", category: "Books", price: 489, originalPrice: 679, rating: 4.8, reviews: 5234, image: "https://images.unsplash.com/photo-1496104679561-38b02ff1e8da?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 88, name: "Project Hail Mary", category: "Books", price: 549, originalPrice: 749, rating: 4.9, reviews: 13456, image: "https://images.unsplash.com/photo-1516542076529-1ea3854896f2?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 89, name: "The House in the Cerulean Sea", category: "Books", price: 399, originalPrice: 549, rating: 4.7, reviews: 9876, image: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=500&q=80", badge: "hot", trending: false, recommended: false },
  { id: 90, name: "Scythe by Neal Shusterman", category: "Books", price: 429, originalPrice: 599, rating: 4.6, reviews: 7654, image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&q=80", badge: "new", trending: true, recommended: true },
  // Toys
  { id: 91, name: "LEGO Star Wars Set", category: "Toys", price: 4999, originalPrice: 6999, rating: 4.8, reviews: 8765, image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 92, name: "Funko Pop Collectibles", category: "Toys", price: 1299, originalPrice: 1799, rating: 4.6, reviews: 6543, image: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 93, name: "Nintendo Switch Pro Controller", category: "Toys", price: 7999, originalPrice: 9999, rating: 4.7, reviews: 9234, image: "https://images.unsplash.com/photo-1538481143235-b7ad438af126?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 94, name: "Rubik's Cube Speed Set", category: "Toys", price: 799, originalPrice: 1199, rating: 4.5, reviews: 5123, image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 95, name: "Hot Wheels Track Set", category: "Toys", price: 2999, originalPrice: 4299, rating: 4.7, reviews: 7654, image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&q=80", badge: "hot", trending: true, recommended: false },
  { id: 96, name: "Barbie Dream House", category: "Toys", price: 9999, originalPrice: 13999, rating: 4.8, reviews: 4321, image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500&q=80", badge: "new", trending: false, recommended: true },
  { id: 97, name: "Action Figure Collection", category: "Toys", price: 1999, originalPrice: 2799, rating: 4.6, reviews: 6432, image: "https://images.unsplash.com/photo-1602121831148-3c29a2c68c01?w=500&q=80", badge: "sale", trending: true, recommended: true },
  { id: 98, name: "Board Game Bundle Pack", category: "Toys", price: 3499, originalPrice: 4999, rating: 4.7, reviews: 5234, image: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=500&q=80", badge: "hot", trending: false, recommended: false },
  { id: 99, name: "Drone with Camera", category: "Toys", price: 8999, originalPrice: 12999, rating: 4.8, reviews: 3456, image: "https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=500&q=80", badge: "new", trending: true, recommended: true },
  { id: 100, name: "Building Blocks Mega Set", category: "Toys", price: 1599, originalPrice: 2299, rating: 4.5, reviews: 8234, image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=500&q=80", badge: "sale", trending: false, recommended: false },
  { id: 101, name: "Bluetooth Speaker Toy", category: "Toys", price: 2499, originalPrice: 3499, rating: 4.6, reviews: 4123, image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 102, name: "Remote Control Car", category: "Toys", price: 3999, originalPrice: 5499, rating: 4.7, reviews: 6789, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&q=80", badge: "new", trending: true, recommended: false },
  { id: 103, name: "Slime & Putty Pack", category: "Toys", price: 599, originalPrice: 899, rating: 4.4, reviews: 9234, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&q=80", badge: "sale", trending: false, recommended: true },
  { id: 104, name: "Puzzle Collection 1000pc", category: "Toys", price: 1299, originalPrice: 1799, rating: 4.6, reviews: 5432, image: "https://images.unsplash.com/photo-1606503153255-59d8b8b3b63a?w=500&q=80", badge: "hot", trending: true, recommended: true },
  { id: 105, name: "Kids Robot Toy", category: "Toys", price: 4999, originalPrice: 6999, rating: 4.8, reviews: 3876, image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=500&q=80", badge: "new", trending: true, recommended: false }
];
let cart = JSON.parse(localStorage.getItem('preferra_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('preferra_wishlist')) || [];
let currentPage = 'home';
let slideIndex = 0;
let slideInterval;
let filteredProducts = [...products];

const comparisonPlatformsByCategory = {
  Electronics: ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital', 'Vijay Sales'],
  Fashion: ['Myntra', 'Ajio', 'Amazon', 'Flipkart', 'Tata CLiQ'],
  'Home & Kitchen': ['Amazon', 'Flipkart', 'Pepperfry', 'Croma', 'Reliance Digital'],
  Sports: ['Decathlon', 'Amazon', 'Flipkart', 'Tata CLiQ', 'Myntra'],
  Beauty: ['Nykaa', 'Purplle', 'Amazon', 'Flipkart', 'Tira'],
  Books: ['Amazon', 'Flipkart', 'Bookswagon', 'Crossword', 'SapnaOnline'],
  Toys: ['Amazon', 'FirstCry', 'Flipkart', 'Hamleys', 'Hopscotch']
};

// â”€â”€â”€ CHECKOUT/PAYMENT STATE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
let checkoutData = {
  items: [],
  total: 0,
  tax: 0,
  finalTotal: 0,
  shippingAddress: 'Default Address',
  paymentMethod: 'credit_card'
};
// â”€â”€â”€ INIT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
window.addEventListener('DOMContentLoaded', async () => {
  // Check and restore session
  if (sessionId) {
    const verification = await apiCall(`/auth/verify/${sessionId}`);
    if (verification?.valid) {
      currentUserId = verification.user.id;
      currentUser = verification.user;
      await syncUserCollections();
    } else {
      clearSessionState();
    }
  }

  updateAuthUI();
  document.addEventListener('click', handleDocumentClick);

  // Keep the complete local catalog and only refresh images from the backend.
  await hydrateProductImages();

  updateBadges();
  renderSection('recommendedGrid', products.filter(p => p.recommended).slice(0, 20));
  renderSection('trendingGrid', products.filter(p => p.trending).slice(0, 20));
  startSlider();
  startCountdown();
  initNavScroll();
  renderProducts(products);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeCompareModal();
});

// â”€â”€â”€ PAGE NAVIGATION â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(`page-${page}`)?.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentPage = page;
  closeProfileMenu();
  closeCompareModal();

  if (page === 'cart') renderCart();
  if (page === 'wishlist') renderWishlist();
  if (page === 'products') renderProducts(filteredProducts);
  if (page === 'login' || page === 'signup') resetAuthForms();
  if (page === 'payment') initPaymentPage();
  if (page === 'dispatch') initDispatchPage();
}

// â”€â”€â”€ HERO SLIDER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function startSlider() {
  slideInterval = setInterval(() => changeSlide(1), 5000);
}
function changeSlide(dir) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  slides[slideIndex].classList.remove('active');
  dots[slideIndex].classList.remove('active');
  slideIndex = (slideIndex + dir + slides.length) % slides.length;
  slides[slideIndex].classList.add('active');
  dots[slideIndex].classList.add('active');
}
function goSlide(i) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  slides[slideIndex].classList.remove('active');
  dots[slideIndex].classList.remove('active');
  slideIndex = i;
  slides[slideIndex].classList.add('active');
  dots[slideIndex].classList.add('active');
}

// â”€â”€â”€ COUNTDOWN â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function startCountdown() {
  let h = 5, m = 23, s = 59;
  setInterval(() => {
    s--;
    if (s < 0) { s = 59; m--; }
    if (m < 0) { m = 59; h--; }
    if (h < 0) { h = 5; m = 59; s = 59; }
    document.getElementById('ch').textContent = String(h).padStart(2, '0');
    document.getElementById('cm').textContent = String(m).padStart(2, '0');
    document.getElementById('cs').textContent = String(s).padStart(2, '0');
  }, 1000);
}

// â”€â”€â”€ NAVBAR SCROLL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
  });
}

// â”€â”€â”€ DARK MODE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function toggleDark() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('darkToggle').innerHTML = isDark
    ? '<i class="fas fa-moon"></i>'
    : '<i class="fas fa-sun"></i>';
}

// â”€â”€â”€ MOBILE MENU â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('active');
}

// â”€â”€â”€ AUTH FUNCTIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
async function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('authEmail').value.trim().toLowerCase();
  const password = document.getElementById('authPassword').value;
  const submitButton = event.target.querySelector('button[type="submit"]');

  // Clear error messages
  document.getElementById('emailErr').textContent = '';
  document.getElementById('pwdErr').textContent = '';

  if (!email || !password) {
    if (!email) document.getElementById('emailErr').textContent = 'Email is required';
    if (!password) document.getElementById('pwdErr').textContent = 'Password is required';
    return;
  }

  setAuthButtonState(submitButton, true, 'Signing In...');
  const result = await apiCall('/auth/signin', 'POST', { email, password });
  setAuthButtonState(submitButton, false, 'Sign In');

  if (result?.sessionId) {
    sessionId = result.sessionId;
    currentUserId = result.user.id;
    currentUser = result.user;
    localStorage.setItem('preferraSessionId', sessionId);
    await syncUserCollections();
    updateAuthUI();
    showToast(result.message || 'Login successful!', 'success');
    event.target.reset();
    showPage('home');
  } else {
    const errorMessage = result?.error || result?.message || 'Login failed';
    document.getElementById('pwdErr').textContent = errorMessage;
    showToast(errorMessage, 'error');
  }
}

async function handleSignup(event) {
  event.preventDefault();
  const name = document.getElementById('fullName').value.trim();
  const email = document.getElementById('signupEmail').value.trim().toLowerCase();
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const submitButton = event.target.querySelector('button[type="submit"]');

  // Clear error messages
  document.getElementById('nameErrorMsg').textContent = '';
  document.getElementById('emailErrorMsg').textContent = '';
  document.getElementById('passwordErrorMsg').textContent = '';
  document.getElementById('confirmErrorMsg').textContent = '';

  let hasError = false;

  // Validation
  if (!name || name.length < 2) {
    document.getElementById('nameErrorMsg').textContent = 'Please enter a valid name';
    hasError = true;
  }

  if (!email || !email.includes('@')) {
    document.getElementById('emailErrorMsg').textContent = 'Please enter a valid email';
    hasError = true;
  }

  if (!password || password.length < 6) {
    document.getElementById('passwordErrorMsg').textContent = 'Password must be at least 6 characters';
    hasError = true;
  }

  if (!confirmPassword) {
    document.getElementById('confirmErrorMsg').textContent = 'Please confirm your password';
    hasError = true;
  }

  if (password !== confirmPassword) {
    document.getElementById('confirmErrorMsg').textContent = 'Passwords do not match';
    hasError = true;
  }

  if (hasError) return;

  setAuthButtonState(submitButton, true, 'Creating Account...');
  const result = await apiCall('/auth/signup', 'POST', { name, email, password });
  setAuthButtonState(submitButton, false, 'Create Account');

  if (result?.sessionId) {
    sessionId = result.sessionId;
    currentUserId = result.user.id;
    currentUser = result.user;
    localStorage.setItem('preferraSessionId', sessionId);
    await syncUserCollections();
    updateAuthUI();
    showToast(result.message || 'Account created successfully!', 'success');
    event.target.reset();
    showPage('home');
  } else {
    const errorMessage = result?.error || result?.message || 'Signup failed';
    document.getElementById('emailErrorMsg').textContent = errorMessage;
    showToast(errorMessage, 'error');
  }
}

function resetAuthForms() {
  const formIds = ['page-login', 'page-signup'];

  formIds.forEach(pageId => {
    const page = document.getElementById(pageId);
    const form = page?.querySelector('form');
    if (form) form.reset();
    page?.querySelectorAll('.error-msg').forEach(errorEl => {
      errorEl.textContent = '';
    });
  });
}

function getUserInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'P';
  return parts.slice(0, 2).map(part => part[0].toUpperCase()).join('');
}

function getCompactUserInitial(name = '') {
  const initials = getUserInitials(name);
  return initials.charAt(0) || 'P';
}

function updateAuthUI() {
  const isLoggedIn = Boolean(currentUserId && currentUser);
  const navLoginBtn = document.querySelector('.nav-login-btn');
  const profileMenu = document.getElementById('profileMenu');
  const mobileLoginLink = document.getElementById('mobileLoginLink');
  const mobileProfileCard = document.getElementById('mobileProfileCard');

  if (navLoginBtn) navLoginBtn.hidden = isLoggedIn;
  if (profileMenu) profileMenu.hidden = !isLoggedIn;
  if (mobileLoginLink) mobileLoginLink.hidden = isLoggedIn;
  if (mobileProfileCard) mobileProfileCard.hidden = !isLoggedIn;

  if (!isLoggedIn) return;

  const safeName = currentUser.name || 'Profile';
  const safeEmail = currentUser.email || '';
  const initials = getUserInitials(safeName);
  const compactInitial = getCompactUserInitial(safeName);

  const textTargets = {
    profileName: safeName,
    profileEmail: safeEmail,
    profileDropdownName: safeName,
    profileDropdownEmail: safeEmail,
    mobileProfileName: safeName,
    mobileProfileEmail: safeEmail
  };

  Object.entries(textTargets).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  });

  const avatarTargets = {
    profileAvatar: compactInitial,
    profileDropdownAvatar: initials,
    mobileProfileAvatar: initials
  };

  Object.entries(avatarTargets).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const textEl = el.querySelector('.profile-avatar-text');
    if (textEl) {
      textEl.textContent = value;
    } else {
      el.textContent = value;
    }
    el.setAttribute('aria-label', `${safeName} avatar`);
    el.title = safeName;
  });
}

function toggleProfileMenu() {
  document.getElementById('profileMenu')?.classList.toggle('open');
}

function closeProfileMenu() {
  document.getElementById('profileMenu')?.classList.remove('open');
}

function handleDocumentClick(event) {
  const profileMenu = document.getElementById('profileMenu');
  if (!profileMenu || !profileMenu.classList.contains('open')) return;
  if (!profileMenu.contains(event.target)) closeProfileMenu();
}

function clearSessionState() {
  sessionId = null;
  currentUserId = null;
  currentUser = null;
  cart = [];
  wishlist = [];
  localStorage.removeItem('preferraSessionId');
  closeProfileMenu();
  updateAuthUI();
  updateBadges();
  refreshProductUI();
}

async function handleLogout() {
  if (sessionId) {
    await apiCall('/auth/logout', 'POST', { sessionId });
  }

  clearSessionState();
  showToast('Logged out successfully', 'success');
  showPage('home');
}

function setAuthButtonState(button, isLoading, label) {
  if (!button) return;
  button.disabled = isLoading;
  button.textContent = label;
}

function togglePwd(toggle) {
  const pwd = document.getElementById('authPassword');
  if (pwd.type === 'password') {
    pwd.type = 'text';
    toggle.classList.add('active');
  } else {
    pwd.type = 'password';
    toggle.classList.remove('active');
  }
}

function toggleSignupPwd(toggle) {
  const pwd = document.getElementById('signupPassword');
  if (pwd.type === 'password') {
    pwd.type = 'text';
    toggle.classList.add('active');
  } else {
    pwd.type = 'password';
    toggle.classList.remove('active');
  }
}

function toggleConfirmPwd(toggle) {
  const pwd = document.getElementById('confirmPassword');
  if (pwd.type === 'password') {
    pwd.type = 'text';
    toggle.classList.add('active');
  } else {
    pwd.type = 'password';
    toggle.classList.remove('active');
  }
}

// â”€â”€â”€ CART FUNCTIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
async function addToCart(productId) {
  if (!currentUserId) {
    showToast('Please login to add items to cart', 'error');
    return showPage('login');
  }

  const result = await apiCall('/cart/add', 'POST', {
    userId: currentUserId,
    productId,
    quantity: 1
  });

  if (result?.success) {
    cart = result.cart;
    updateBadges();
    refreshProductUI();
    showToast('Added to cart!', 'success');
  }
}

async function renderCart() {
  if (!currentUserId) {
    document.getElementById('cartItems').innerHTML = '<div class="empty-cart"><h3>Please login to view cart</h3></div>';
    return;
  }

  const cartData = await apiCall(`/cart/${currentUserId}`);
  const items = cartData?.data || [];

  let html = '';
  let total = 0;

  if (items.length === 0) {
    html = '<div class="empty-cart" style="grid-column:1/-1"><i class="fas fa-shopping-bag"></i><h3>Your cart is empty</h3><button class="btn-primary" onclick="showPage(\'products\')">Continue Shopping</button></div>';
  } else {
    for (const item of items) {
      const product = products.find(p => p.id === parseInt(item.productId));
      if (product) {
        total += product.price * item.quantity;
        html += `
          <div class="cart-item">
            <div class="cart-item-img"><img src="${product.image}" alt="${product.name}"/></div>
            <div>
              <div class="cart-item-title">${product.name}</div>
              <div class="cart-item-category">${product.category}</div>
              <div class="cart-item-price">${formatPrice(product.price)}</div>
              <div class="cart-qty">
                <button onclick="updateQty(${product.id}, ${item.quantity - 1})">âˆ’</button>
                <span>${item.quantity}</span>
                <button onclick="updateQty(${product.id}, ${item.quantity + 1})">+</button>
              </div>
            </div>
            <button class="cart-remove" onclick="removeFromCart(${product.id})"><i class="fas fa-trash"></i></button>
          </div>
        `;
      }
    }
  }

  document.getElementById('cartItems').innerHTML = html;
  renderCartSummary(total, items.length);
}

async function removeFromCart(productId) {
  if (!currentUserId) return;

  const result = await apiCall('/cart/remove', 'POST', {
    userId: currentUserId,
    productId
  });

  if (result?.success) {
    cart = result.cart;
  }
  renderCart();
  updateBadges();
  refreshProductUI();
  showToast('Removed from cart', 'success');
}

async function updateQty(productId, quantity) {
  if (quantity < 1) return removeFromCart(productId);

  if (!currentUserId) return;

  const result = await apiCall('/cart/update', 'POST', {
    userId: currentUserId,
    productId,
    quantity
  });

  if (result?.success) {
    cart = result.cart;
  }
  renderCart();
  updateBadges();
  refreshProductUI();
}

function renderCartSummary(total, count) {
  const html = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Subtotal (${count} items)</span><span>${formatPrice(total)}</span></div>
    <div class="summary-row"><span>Shipping</span><span>Free</span></div>
    <div class="summary-row"><span>Tax</span><span>${formatPrice(Math.round(total * 0.05))}</span></div>
    <div class="summary-row total"><span>Total</span><span>${formatPrice(total + Math.round(total * 0.05))}</span></div>
    <div class="coupon-wrap">
      <input type="text" placeholder="Coupon code" id="couponCode"/>
      <button onclick="applyCoupon()">Apply</button>
    </div>

  `;
  document.getElementById('cartSummary').innerHTML = html;
}

// â”€â”€â”€ WISHLIST FUNCTIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
async function toggleWishlist(productId) {
  if (!currentUserId) {
    showToast('Please login to add to wishlist', 'error');
    return showPage('login');
  }

  const isInWishlist = wishlist.some(w => w.id === productId);
  const endpoint = isInWishlist ? '/wishlist/remove' : '/wishlist/add';

  const result = await apiCall(endpoint, 'POST', {
    userId: currentUserId,
    productId
  });

  if (result?.success) {
    await syncUserCollections();
    refreshProductUI();
    if (currentPage === 'wishlist') {
      renderWishlist();
    }
    showToast(result.message, 'success');
  }
}

async function renderWishlist() {
  if (!currentUserId) {
    document.getElementById('wishlistGrid').innerHTML = '<div style="text-align:center;padding:4rem;grid-column:1/-1"><h3>Please login to view wishlist</h3></div>';
    return;
  }

  const wishlistData = await apiCall(`/wishlist/${currentUserId}`);
  const wishlistIds = (wishlistData?.data || []).map(id => parseInt(id));
  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));

  const html = wishlistProducts.length === 0
    ? '<div style="text-align:center;padding:4rem;grid-column:1/-1"><h3>Your wishlist is empty</h3><button class="btn-primary" onclick="showPage(\'products\')">Continue Shopping</button></div>'
    : wishlistProducts.map(renderCard).join('');

  document.getElementById('wishlistGrid').innerHTML = html;
}

// â”€â”€â”€ PRODUCT RENDERING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function renderCard(product) {
  const inWishlist = wishlist.some(w => w.id === product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const stars = renderStars(product.rating);
  const ratingValue = Number(product.rating || 0).toFixed(1);
  const badgeHtml = product.badge ? `<span class="badge-tag badge-${product.badge}">${product.badge === 'sale' ? `${discount}% OFF` : product.badge}</span>` : '';
  const inCart = cart.some(item => parseInt(item.productId) === product.id);
  const comparePreview = getComparisonPreview(product);

  return `
    <div class="product-card" data-product-id="${product.id}" onclick="openDetail(${product.id})">
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy"/>
        <div class="product-badges">${badgeHtml}</div>
        <button class="wishlist-toggle ${inWishlist ? 'active' : ''}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
          <i class="${inWishlist ? 'fas' : 'far'} fa-heart"></i>
        </button>
        <div class="card-overlay" onclick="event.stopPropagation(); addToCart(${product.id})">
          <i class="fas fa-shopping-bag"></i> ${inCart ? 'Added to Cart' : 'Add to Cart'}
        </div>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <div class="product-title">${product.name}</div>
        <div class="product-rating">
          <span class="stars-display" aria-label="${ratingValue} out of 5 stars">${stars}</span>
          <span class="rating-value">${ratingValue}</span>
          <span class="rating-count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          <span class="price-original">${formatPrice(product.originalPrice)}</span>
          <span class="price-discount">${discount}% off</span>
        </div>
        <button class="compare-trigger" onclick="event.stopPropagation(); openCompareModal(${product.id})">
          <i class="fas fa-scale-balanced"></i> Compare prices
          <span>Best: ${formatPrice(comparePreview.bestPrice)} on ${comparePreview.bestPlatform}</span>
        </button>
      </div>
    </div>
  `;
}

function renderStars(rating) {
  const normalizedRating = Math.max(0, Math.min(5, Number(rating) || 0));
  let stars = '';

  for (let i = 1; i <= 5; i++) {
    if (normalizedRating >= i) {
      stars += '<i class="fas fa-star star-icon" aria-hidden="true"></i>';
    } else if (normalizedRating >= i - 0.5) {
      stars += '<i class="fas fa-star-half-stroke star-icon" aria-hidden="true"></i>';
    } else {
      stars += '<i class="far fa-star star-icon empty" aria-hidden="true"></i>';
    }
  }

  return stars;
}

function renderSection(containerId, prods) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = prods.map(renderCard).join('');
}

function renderProducts(prods) {
  const grid = document.getElementById('productsGrid');
  const count = document.getElementById('resultCount');
  if (!grid) return;
  if (prods.length === 0) {
    grid.innerHTML = `<div style="text-align:center;padding:4rem;grid-column:1/-1"><i class="fas fa-search" style="font-size:3rem;color:var(--border);margin-bottom:1rem;display:block"></i><h3>No products found</h3><p style="color:var(--text-muted)">Try adjusting your filters</p></div>`;
  } else {
    grid.innerHTML = prods.map(renderCard).join('');
  }
  if (count) count.innerHTML = `Showing <strong>${prods.length}</strong> of <strong>${products.length}</strong> products`;
}

// â”€â”€â”€ SEARCH & FILTER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
async function handleSearch(query) {
  if (!query) {
    filteredProducts = [...products];
    renderProducts(filteredProducts);
    return;
  }

  const result = await apiCall(`/products/search/${query}`);
  if (result?.data) {
    filteredProducts = result.data;
  } else {
    // Fallback to local search if API fails
    const q = query.toLowerCase();
    filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }
  renderProducts(filteredProducts);
}

async function filterCategory(category) {
  showPage('products');

  const result = await apiCall(`/products/category/${category}`);
  if (result?.data) {
    filteredProducts = result.data;
  } else {
    // Fallback to local filtering if API fails
    filteredProducts = products.filter(p => p.category === category);
  }
  document.getElementById('productsPageTitle').textContent = category;
  renderProducts(filteredProducts);
}

function applyFilters() {
  const selectedCats = Array.from(document.querySelectorAll('.cat-check:checked')).map(c => c.value);
  const allSelected = selectedCats.includes('all');
  const maxPrice = parseInt(document.getElementById('priceRange').value);
  const rating = parseInt(document.querySelector('input[name="rating"]:checked').value);

  filteredProducts = products.filter(p => {
    const catMatch = allSelected || selectedCats.includes(p.category);
    const priceMatch = p.price <= maxPrice;
    const ratingMatch = p.rating >= rating;
    return catMatch && priceMatch && ratingMatch;
  });

  const sort = document.getElementById('sortSelect').value;
  if (sort === 'price-asc') filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filteredProducts.sort((a, b) => b.price - a.price);
  if (sort === 'rating') filteredProducts.sort((a, b) => b.rating - a.rating);

  renderProducts(filteredProducts);
}

function updatePriceLabel(value) {
  document.getElementById('priceLabel').textContent = formatPrice(parseInt(value, 10));
}

function clearFilters() {
  document.querySelectorAll('.cat-check').forEach(c => c.checked = c.value === 'all');
  document.getElementById('priceRange').value = 100000;
  updatePriceLabel(100000);
  document.querySelector('input[name="rating"][value="0"]').checked = true;
  document.getElementById('sortSelect').value = 'default';
  filteredProducts = [...products];
  renderProducts(filteredProducts);
}

// â”€â”€â”€ SIDEBAR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function toggleSidebar() {
  const body = document.getElementById('sidebarBody');
  const chevron = document.getElementById('sidebarChevron');
  body.classList.toggle('open');
  chevron.style.transform = body.classList.contains('open') ? 'rotate(180deg)' : '';
}

// â”€â”€â”€ OTHER UTILITIES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function updateBadges() {
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
  document.getElementById('cartBadge').textContent = cartCount;
  document.getElementById('wishlistBadge').textContent = wishlist.length;
}

async function syncUserCollections() {
  if (!currentUserId) {
    cart = [];
    wishlist = [];
    updateBadges();
    return;
  }

  const [cartData, wishlistData] = await Promise.all([
    apiCall(`/cart/${currentUserId}`),
    apiCall(`/wishlist/${currentUserId}`)
  ]);

  cart = cartData?.data || [];
  wishlist = wishlistData?.data?.map(id => ({ id: parseInt(id) })) || [];
  updateBadges();
}

function refreshProductUI() {
  renderSection('recommendedGrid', products.filter(p => p.recommended).slice(0, 20));
  renderSection('trendingGrid', products.filter(p => p.trending).slice(0, 20));

  if (currentPage === 'products') {
    renderProducts(filteredProducts);
  }

  if (currentPage === 'detail') {
    const productName = document.getElementById('detailBreadcrumb')?.textContent;
    const currentProduct = products.find(product => product.name === productName);
    if (currentProduct) {
      openDetail(currentProduct.id);
    }
  }
}

function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show toast-${type}`;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function subscribeNewsletter() {
  const email = document.querySelector('.newsletter-form input').value;
  if (!email) return showToast('Please enter an email', 'error');
  showToast('Subscribed successfully!', 'success');
  document.querySelector('.newsletter-form input').value = '';
}

function applyCoupon() {
  showToast('Coupon applied!', 'success');
}

function getComparisonPlatforms(category) {
  return comparisonPlatformsByCategory[category] || ['Amazon', 'Flipkart', 'Tata CLiQ', 'Reliance Digital'];
}

function createPlatformComparison(product, platform, index) {
  const seed = (product.id * 31) + (index * 17) + platform.length;
  const delta = ((seed % 19) - 9) / 100;
  const adjustedPrice = Math.max(99, Math.round(product.price * (1 + delta)));
  const shippingFee = (seed % 4 === 0) ? 0 : ((seed % 3) + 1) * 49;
  const deliveryDays = (seed % 5) + 1;
  const rating = (4 + ((seed % 9) / 10)).toFixed(1);
  const stockLabel = (seed % 6 === 0) ? 'Limited stock' : 'In stock';
  const offerPercent = Math.max(3, Math.min(18, Math.round(((product.originalPrice - adjustedPrice) / product.originalPrice) * 100)));
  const totalPrice = adjustedPrice + shippingFee;

  return {
    platform,
    adjustedPrice,
    shippingFee,
    totalPrice,
    deliveryText: deliveryDays === 1 ? 'Delivery by tomorrow' : `Delivery in ${deliveryDays} days`,
    rating,
    stockLabel,
    offerText: shippingFee === 0 ? `${offerPercent}% off + free delivery` : `${offerPercent}% off available`
  };
}

function getComparisonData(product) {
  const comparisons = getComparisonPlatforms(product.category).map((platform, index) =>
    createPlatformComparison(product, platform, index)
  ).sort((a, b) => a.totalPrice - b.totalPrice);

  return comparisons.map((entry, index) => ({
    ...entry,
    isBest: index === 0
  }));
}

function getComparisonPreview(product) {
  const comparisons = getComparisonData(product);
  return {
    bestPlatform: comparisons[0].platform,
    bestPrice: comparisons[0].totalPrice,
    saving: Math.max(product.price - comparisons[0].totalPrice, 0)
  };
}

function renderCompareContent(product) {
  const comparisons = getComparisonData(product);
  const bestDeal = comparisons[0];
  const priceGap = Math.max(product.price - bestDeal.totalPrice, 0);

  return `
    <div class="compare-head">
      <div class="compare-head-copy">
        <span class="compare-label">Price Comparison</span>
        <h2 id="compareTitle">Compare ${product.name}</h2>
        <p>Estimated prices across major e-commerce platforms so shoppers can spot the best deal quickly.</p>
      </div>
      <div class="compare-product-chip">
        <img src="${product.image}" alt="${product.name}"/>
        <div>
          <strong>${product.name}</strong>
          <span>${product.category}</span>
        </div>
      </div>
    </div>

    <div class="compare-summary-strip">
      <div class="compare-summary-card preferra">
        <span>Preferra Price</span>
        <strong>${formatPrice(product.price)}</strong>
        <small>Current store price</small>
      </div>
      <div class="compare-summary-card best">
        <span>Best External Deal</span>
        <strong>${formatPrice(bestDeal.totalPrice)}</strong>
        <small>${bestDeal.platform} â€¢ ${bestDeal.deliveryText}</small>
      </div>
      <div class="compare-summary-card savings">
        <span>Potential Difference</span>
        <strong>${priceGap > 0 ? `Save ${formatPrice(priceGap)}` : 'You already match the best price'}</strong>
        <small>${priceGap > 0 ? 'Compared with Preferra pricing' : 'Preferra is competitive here'}</small>
      </div>
    </div>

    <div class="compare-grid">
      ${comparisons.map(item => `
        <article class="compare-platform-card ${item.isBest ? 'best' : ''}">
          <div class="compare-platform-top">
            <div>
              <h3>${item.platform}</h3>
              <span>${item.stockLabel}</span>
            </div>
            ${item.isBest ? '<span class="compare-badge">Best Deal</span>' : ''}
          </div>

          <div class="compare-price-line">
            <strong>${formatPrice(item.totalPrice)}</strong>
            <span>${item.shippingFee === 0 ? 'Free delivery' : `Incl. ${formatPrice(item.shippingFee)} shipping`}</span>
          </div>

          <div class="compare-platform-meta">
            <span><i class="fas fa-star"></i> ${item.rating} rating</span>
            <span><i class="fas fa-truck-fast"></i> ${item.deliveryText}</span>
            <span><i class="fas fa-tags"></i> ${item.offerText}</span>
          </div>

          <div class="compare-platform-footer">
            <span class="${item.totalPrice <= product.price ? 'compare-good' : 'compare-neutral'}">
              ${item.totalPrice <= product.price ? `${formatPrice(product.price - item.totalPrice)} lower than Preferra` : `${formatPrice(item.totalPrice - product.price)} above Preferra`}
            </span>
            <button type="button" onclick="showToast('Link this card to a live marketplace API when you are ready.', 'info')">Open offer</button>
          </div>
        </article>
      `).join('')}
    </div>

    <div class="compare-note">
      <i class="fas fa-circle-info"></i>
      <p>These comparison values are currently demo estimates based on the product category and price. You can connect real marketplace APIs later for live pricing.</p>
    </div>
  `;
}

function openCompareModal(productId) {
  const product = products.find(p => p.id === productId);
  const modal = document.getElementById('compareModal');
  const content = document.getElementById('compareContent');

  if (!product || !modal || !content) {
    return showToast('Unable to load price comparison', 'error');
  }

  content.innerHTML = renderCompareContent(product);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCompareModal() {
  const modal = document.getElementById('compareModal');
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  document.body.style.overflow = '';
}

window.openCompareModal = openCompareModal;
window.closeCompareModal = closeCompareModal;

function openDetail(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return showToast('Product not found', 'error');

  showPage('detail');

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const badgeHtml = product.badge ? `<span class="badge-tag badge-${product.badge}">${product.badge === 'sale' ? `${discount}% OFF` : product.badge.toUpperCase()}</span>` : '';
  const inWishlist = wishlist.some(w => w.id === product.id);
  const stars = renderStars(product.rating);
  const comparePreview = getComparisonPreview(product);

  const detailHTML = `
    <div class="detail-container">
      <div class="detail-grid">
        <div class="detail-images">
          <div class="main-image">
            <img src="${product.image}" alt="${product.name}"/>
            <div class="product-badges">${badgeHtml}</div>
          </div>
          <div class="image-thumbs">
            <img src="${product.image}" alt="${product.name}" class="thumb active" onclick="this.parentElement.parentElement.querySelector('.main-image img').src=this.src"/>
          </div>
        </div>
        
        <div class="detail-info">
          <div class="detail-category">${product.category}</div>
          <h1 class="detail-title">${product.name}</h1>
          
          <div class="detail-rating">
            <span class="stars-display">${stars}</span>
            <span class="rating-info">${Number(product.rating || 0).toFixed(1)} out of 5 | ${product.reviews.toLocaleString()} reviews</span>
          </div>

          <div class="detail-pricing">
            <div class="price-block">
              <span class="price-label">Price</span>
              <div class="price-values">
                <span class="price-current">${formatPrice(product.price)}</span>
                <span class="price-original">${formatPrice(product.originalPrice)}</span>
                <span class="price-discount">${discount}% off</span>
              </div>
            </div>
          </div>

          <div class="detail-highlights">
            <h3>Key Features</h3>
            <ul>
              <li><i class="fas fa-check"></i> Premium Quality</li>
              <li><i class="fas fa-check"></i> Fast Delivery</li>
              <li><i class="fas fa-check"></i> 30-Day Returns</li>
              <li><i class="fas fa-check"></i> Authentic Product</li>
            </ul>
          </div>

          <div class="detail-actions">
            <button class="btn-primary btn-large" onclick="addToCart(${product.id})">
              <i class="fas fa-shopping-bag"></i> Add to Cart
            </button>
            <button class="btn-secondary btn-large ${inWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
              <i class="fas ${inWishlist ? 'fas' : 'far'} fa-heart"></i> Wishlist
            </button>
            <button class="btn-secondary btn-large compare-btn-detail" onclick="openCompareModal(${product.id})">
              <i class="fas fa-scale-balanced"></i> Compare Prices
            </button>
          </div>

          <div class="compare-inline-card">
            <div class="compare-inline-copy">
              <span>Quick market scan</span>
              <strong>Best external price: ${formatPrice(comparePreview.bestPrice)}</strong>
              <small>${comparePreview.bestPlatform}${comparePreview.saving > 0 ? ` • Save up to ${formatPrice(comparePreview.saving)}` : ' • Preferra is already competitive'}</small>
            </div>
            <button type="button" class="compare-inline-btn" onclick="openCompareModal(${product.id})">View full comparison</button>
          </div>

          <div class="detail-meta">
            <div class="meta-item">
              <i class="fas fa-truck"></i>
              <div><strong>Free Delivery</strong><span>On orders above ${formatPrice(499)}</span></div>
            </div>
            <div class="meta-item">
              <i class="fas fa-shield"></i>
              <div><strong>Secure Payment</strong><span>100% Protected</span></div>
            </div>
            <div class="meta-item">
              <i class="fas fa-redo"></i>
              <div><strong>Easy Returns</strong><span>30-day policy</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-description">
        <h2>About this product</h2>
        <p>This premium ${product.category.toLowerCase()} item is carefully selected to meet the highest quality standards. With excellent ratings from thousands of satisfied customers, this product is a great choice for anyone looking for quality and value.</p>
        <p><strong>Category:</strong> ${product.category}</p>
        <p><strong>Rating:</strong> ${product.rating}/5.0 (${product.reviews.toLocaleString()} verified reviews)</p>
      </div>
    </div>
  `;

  document.getElementById('productDetailContent').innerHTML = detailHTML;
  document.getElementById('detailBreadcrumb').textContent = product.name;

  // Show related products
  const relatedProducts = products.filter(p =>
    p.category === product.category && p.id !== product.id
  ).slice(0, 8);
  renderSection('relatedGrid', relatedProducts);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// â”€â”€â”€ SOCIAL LOGIN HANDLERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function loginWithGoogle() {
  // TODO: Integrate with Google OAuth2
  showToast('Google login integration coming soon!', 'info');
  // For now, create a demo session
  setTimeout(() => {
    const demoUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Google User',
      email: 'user@gmail.com'
    };
    sessionId = Math.random().toString(36).substr(2, 9);
    currentUserId = demoUser.id;
    currentUser = demoUser;
    localStorage.setItem('preferraSessionId', sessionId);
    updateAuthUI();
    showToast('Logged in with Google!', 'success');
    showPage('home');
  }, 500);
}

function loginWithFacebook() {
  // TODO: Integrate with Facebook Login
  showToast('Facebook login integration coming soon!', 'info');
  // For now, create a demo session
  setTimeout(() => {
    const demoUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Facebook User',
      email: 'user@facebook.com'
    };
    sessionId = Math.random().toString(36).substr(2, 9);
    currentUserId = demoUser.id;
    currentUser = demoUser;
    localStorage.setItem('preferraSessionId', sessionId);
    updateAuthUI();
    showToast('Logged in with Facebook!', 'success');
    showPage('home');
  }, 500);
}

// â”€â”€â”€ GEMINI AI INTEGRATION â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Generate product description using Gemini AI
async function generateProductDescription(productName, category, price) {
  try {
    const response = await apiCall('/gemini/generate-description', 'POST', {
      productName,
      category,
      price
    });

    if (response?.success) {
      return response.description;
    }
  } catch (error) {
    console.error('Error generating description:', error);
  }
  return null;
}

// Generate AI review for a product
async function generateProductReview(productName, category) {
  try {
    const response = await apiCall('/gemini/generate-review', 'POST', {
      productName,
      category
    });

    if (response?.success) {
      return response.review;
    }
  } catch (error) {
    console.error('Error generating review:', error);
  }
  return null;
}

// Generate image prompt for product using Gemini
async function generateImagePrompt(productName, category) {
  try {
    const response = await apiCall('/gemini/generate-image-prompt', 'POST', {
      productName,
      category
    });

    if (response?.success) {
      return response.imagePrompt;
    }
  } catch (error) {
    console.error('Error generating image prompt:', error);
  }
  return null;
}

// Get personalized product recommendations from Gemini
async function getAIRecommendations(userPreferences, budget, category) {
  try {
    const response = await apiCall('/gemini/generate-recommendations', 'POST', {
      userPreferences,
      budget,
      category
    });

    if (response?.success) {
      showToast('ðŸ“‹ AI Recommendations Generated!', 'success');
      alert('AI Product Recommendations:\n\n' + response.recommendations);
      return response.recommendations;
    }
  } catch (error) {
    console.error('Error getting recommendations:', error);
  }
  return null;
}

// Product Assistant Chat with Gemini
async function productAssistantChat(message, context = 'Product inquiry') {
  try {
    const response = await apiCall('/gemini/product-assistant', 'POST', {
      message,
      context
    });

    if (response?.success) {
      return response.assistantResponse;
    }
  } catch (error) {
    console.error('Error in product assistant:', error);
  }
  return null;
}

// Analyze product quality and details
async function analyzeProduct(productName, specifications, pricePoint) {
  try {
    const response = await apiCall('/gemini/analyze-product', 'POST', {
      productName,
      specifications,
      pricePoint
    });

    if (response?.success) {
      return response.analysis;
    }
  } catch (error) {
    console.error('Error analyzing product:', error);
  }
  return null;
}

// Show product analysis in a formatted way
async function showProductAnalysis() {
  const productId = prompt('Enter Product ID to analyze:');
  if (!productId) return;

  const product = products.find(p => p.id === parseInt(productId));
  if (!product) return showToast('Product not found', 'error');

  showToast('ðŸ¤– Analyzing product with AI...', 'info');
  const analysis = await analyzeProduct(
    product.name,
    `Price: ${formatPrice(product.price)}, Category: ${product.category}, Rating: ${product.rating}/5`,
    product.price
  );

  if (analysis) {
    alert('ðŸ“Š Product Analysis:\n\n' + analysis);
  }
}

// Show AI Product Recommendations
function askForRecommendations() {
  const preferences = prompt('What are you looking for? (e.g., "Gaming laptop under 100000")');
  if (preferences) {
    getAIRecommendations(preferences, null, null);
  }
}

// â”€â”€â”€ DISPATCH/ORDER TRACKING FUNCTIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initDispatchPage() {
  const loginPrompt = document.getElementById('dispatchLoginPrompt');
  const ordersContainer = document.getElementById('dispatchOrdersContainer');
  
  if (!currentUserId) {
    loginPrompt.style.display = 'flex';
    ordersContainer.style.display = 'none';
    return;
  }
  
  loginPrompt.style.display = 'none';
  ordersContainer.style.display = 'block';
  
  renderDispatchOrders();
}

async function renderDispatchOrders() {
  // Fetch orders for the current user
  const ordersData = await apiCall(`/orders/${currentUserId}`);
  const orders = ordersData?.data || [];
  
  const ordersList = document.getElementById('dispatchOrdersList');
  const emptyState = document.getElementById('dispatchEmptyState');
  
  if (orders.length === 0) {
    emptyState.style.display = 'block';
    ordersList.innerHTML = '';
    return;
  }
  
  emptyState.style.display = 'none';
  
  const ordersHTML = orders.map(order => {
    const statusStages = getStatusStages(order.status);
    const statusPercentage = ((statusStages.currentStage - 1) / (statusStages.total - 1)) * 100;
    
    const itemsHTML = (order.items || []).map(item => {
      const product = products.find(p => p.id === parseInt(item.productId));
      return `
        <div class="dispatch-item">
          <img src="${product?.image}" alt="${product?.name}" />
          <div class="item-info">
            <strong>${product?.name}</strong>
            <span class="qty">Qty: ${item.quantity}</span>
          </div>
          <div class="item-price">${formatPrice(product?.price * item.quantity)}</div>
        </div>
      `;
    }).join('');
    
    return `
      <div class="dispatch-order-card">
        <div class="order-header">
          <div class="order-id">
            <span class="label">Order ID:</span>
            <span class="id">#${order._id ? order._id.slice(-8).toUpperCase() : order.id}</span>
          </div>
          <div class="order-date">
            <span class="label">Order Date:</span>
            <span class="date">${new Date(order.createdAt || Date.now()).toLocaleDateString()}</span>
          </div>
          <div class="order-total">
            <span class="label">Total:</span>
            <span class="total">${formatPrice(order.total)}</span>
          </div>
        </div>
        
        <div class="dispatch-timeline">
          <div class="timeline-track">
            <div class="timeline-progress" style="width: ${statusPercentage}%"></div>
          </div>
          <div class="timeline-stages">
            <div class="timeline-stage ${statusStages.currentStage >= 1 ? 'active completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Order Placed</strong>
                <small>Confirmed</small>
              </div>
            </div>
            <div class="timeline-stage ${statusStages.currentStage >= 2 ? 'active' : ''}${statusStages.currentStage >= 2 ? ' completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Packed</strong>
                <small>${statusStages.currentStage >= 2 ? 'Processing' : 'Pending'}</small>
              </div>
            </div>
            <div class="timeline-stage ${statusStages.currentStage >= 3 ? 'active' : ''}${statusStages.currentStage >= 3 ? ' completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Shipped</strong>
                <small>${statusStages.currentStage >= 3 ? 'In Transit' : 'Pending'}</small>
              </div>
            </div>
            <div class="timeline-stage ${statusStages.currentStage >= 4 ? 'active completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Delivered</strong>
                <small>${statusStages.currentStage >= 4 ? 'Completed' : 'Pending'}</small>
              </div>
            </div>
          </div>
        </div>
        
        <div class="dispatch-items">
          ${itemsHTML}
        </div>
        
        <div class="dispatch-footer">
          <div class="status-badge status-${order.status}">
            <i class="fas fa-${getStatusIcon(order.status)}"></i>
            <span>${getStatusLabel(order.status)}</span>
          </div>
          <div class="address-info">
            <i class="fas fa-map-marker-alt"></i>
            <div>
              <strong>${order.shippingAddress?.name || 'Unknown'}</strong>
              <small>${order.shippingAddress?.address || 'Address not available'}</small>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  ordersList.innerHTML = ordersHTML;
}

function getStatusStages(status) {
  const stages = {
    'pending': 1,
    'confirmed': 1,
    'processing': 2,
    'packed': 2,
    'shipped': 3,
    'in_transit': 3,
    'delivered': 4,
    'completed': 4
  };
  
  return {
    currentStage: stages[status] || 1,
    total: 4
  };
}

function getStatusIcon(status) {
  const icons = {
    'pending': 'clock',
    'confirmed': 'check-circle',
    'processing': 'cog',
    'packed': 'box',
    'shipped': 'truck',
    'in_transit': 'road',
    'delivered': 'home',
    'completed': 'check-double'
  };
  return icons[status] || 'package';
}

function getStatusLabel(status) {
  const labels = {
    'pending': 'Pending',
    'confirmed': 'Order Confirmed',
    'processing': 'Processing',
    'packed': 'Packed & Ready',
    'shipped': 'Shipped',
    'in_transit': 'In Transit',
    'delivered': 'Delivered',
    'completed': 'Completed'
  };
  return labels[status] || 'Unknown';
}

// â”€â”€â”€ DISPATCH/ORDER TRACKING OVERRIDES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function initDispatchPage() {
  const loginPrompt = document.getElementById('dispatchLoginPrompt');
  const ordersContainer = document.getElementById('dispatchOrdersContainer');

  if (!loginPrompt || !ordersContainer) return;

  if (!currentUserId) {
    loginPrompt.style.display = 'flex';
    ordersContainer.style.display = 'none';
    return;
  }

  loginPrompt.style.display = 'none';
  ordersContainer.style.display = 'block';
  renderDispatchOrders();
}

function getLocalDispatchOrders() {
  const savedOrders = JSON.parse(localStorage.getItem('preferra_demo_orders') || '[]');
  if (!currentUserId) return [];
  return savedOrders.filter(order => !order.userId || order.userId === currentUserId);
}

function normalizeDispatchOrder(order) {
  const normalizedItems = (order.items || []).map(item => {
    const product = products.find(p => p.id === parseInt(item.productId, 10));
    return {
      ...item,
      name: item.name || product?.name || 'Product',
      image: item.image || product?.image || '',
      unitPrice: Number(item.price || product?.price || 0),
      quantity: item.quantity || 1
    };
  });

  return {
    ...order,
    id: order._id || order.id || order.reference,
    reference: order.reference || order._id || order.id,
    items: normalizedItems,
    total: Number(order.total) || normalizedItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0),
    status: order.status || 'pending',
    createdAt: order.createdAt || new Date().toISOString(),
    shippingAddress: order.shippingAddress || {}
  };
}

function mergeDispatchOrders(remoteOrders, localOrders) {
  const merged = new Map();

  [...remoteOrders, ...localOrders].forEach(order => {
    const normalized = normalizeDispatchOrder(order);
    const key = normalized.reference || normalized.id;
    if (key) merged.set(key, normalized);
  });

  return Array.from(merged.values()).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function getDispatchStatusSnapshot(order) {
  const status = order.status || 'pending';
  const city = order.shippingAddress?.city || 'your city';
  const state = order.shippingAddress?.state || order.shippingAddress?.country || 'destination hub';

  const statusMap = {
    pending: {
      location: 'Order received at Preferra',
      note: 'Your order has been confirmed and is waiting to be packed.',
      eta: 'Dispatch within 24 hours'
    },
    confirmed: {
      location: 'Order received at Preferra',
      note: 'Payment is confirmed and the warehouse team is preparing your items.',
      eta: 'Dispatch within 24 hours'
    },
    processing: {
      location: 'Packing at fulfillment warehouse',
      note: 'Your products are being packed and labeled for dispatch.',
      eta: 'Pickup scheduled today'
    },
    packed: {
      location: 'Packed and awaiting courier pickup',
      note: 'The parcel is ready and queued for handoff to the carrier.',
      eta: 'Pickup scheduled today'
    },
    shipped: {
      location: `Left origin hub for ${city}`,
      note: 'The shipment is on the move and has left the first sorting center.',
      eta: `Expected soon in ${city}`
    },
    in_transit: {
      location: `${city} transit hub`,
      note: `The parcel has reached the regional hub and is moving toward ${state}.`,
      eta: 'Out for delivery after final sorting'
    },
    delivered: {
      location: `Delivered in ${city}`,
      note: 'The order has reached the delivery address successfully.',
      eta: 'Completed'
    },
    completed: {
      location: `Delivered in ${city}`,
      note: 'The order has been completed and marked as delivered.',
      eta: 'Completed'
    },
    cancelled: {
      location: 'Order cancelled',
      note: 'This order was cancelled before shipment.',
      eta: 'Cancelled'
    }
  };

  return statusMap[status] || statusMap.pending;
}

async function renderDispatchOrders() {
  const ordersList = document.getElementById('dispatchOrdersList');
  const emptyState = document.getElementById('dispatchEmptyState');

  if (!ordersList || !emptyState) return;

  const ordersData = currentUserId ? await apiCall(`/orders/user/${currentUserId}`) : null;
  const remoteOrders = Array.isArray(ordersData?.data) ? ordersData.data : [];
  const localOrders = getLocalDispatchOrders();
  const orders = mergeDispatchOrders(remoteOrders, localOrders);

  if (orders.length === 0) {
    emptyState.style.display = 'block';
    ordersList.innerHTML = '';
    return;
  }

  emptyState.style.display = 'none';

  const ordersHTML = orders.map(order => {
    const statusStages = getStatusStages(order.status);
    const statusPercentage = ((statusStages.currentStage - 1) / (statusStages.total - 1)) * 100;
    const statusSnapshot = getDispatchStatusSnapshot(order);
    const itemCount = (order.items || []).reduce((sum, item) => sum + (item.quantity || 1), 0);
    const paymentMethodLabelMap = {
      credit_card: 'Card',
      upi: 'UPI',
      wallet: 'Wallet',
      netbanking: 'Net Banking',
      cod: 'Cash on Delivery'
    };
    const paymentLabel = paymentMethodLabelMap[order.paymentMethod] || 'Online Payment';
    const destination = [order.shippingAddress?.city, order.shippingAddress?.state].filter(Boolean).join(', ') || 'Address available';
    const fullAddress = [
      order.shippingAddress?.address,
      order.shippingAddress?.city,
      order.shippingAddress?.state,
      order.shippingAddress?.postalCode
    ].filter(Boolean).join(', ') || 'Address not available';
    const nextStepNote = order.status === 'delivered' || order.status === 'completed'
      ? 'Delivered to your address successfully.'
      : order.status === 'cancelled'
        ? 'This order was cancelled before shipment.'
        : 'The next tracking update will appear automatically here.';

    const itemsHTML = (order.items || []).map(item => `
      <div class="dispatch-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="item-info">
          <strong>${item.name}</strong>
          <span class="qty">Qty: ${item.quantity}</span>
          <span class="dispatch-item-note">Protected delivery and live tracking included</span>
        </div>
        <div class="item-price">${formatPrice((item.unitPrice || item.price || 0) * item.quantity)}</div>
      </div>
    `).join('');

    return `
      <div class="dispatch-order-card">
        <div class="dispatch-order-topline">
          <span class="dispatch-order-pill"><i class="fas fa-bag-shopping"></i>${itemCount} item${itemCount === 1 ? '' : 's'}</span>
          <span class="dispatch-order-pill"><i class="fas fa-credit-card"></i>${paymentLabel}</span>
          <span class="dispatch-order-pill accent"><i class="fas fa-location-dot"></i>${destination}</span>
        </div>

        <div class="order-header">
          <div class="order-id">
            <span class="label">Order ID:</span>
            <span class="id">#${String(order.reference || order.id).slice(-8).toUpperCase()}</span>
          </div>
          <div class="order-date">
            <span class="label">Order Date:</span>
            <span class="date">${new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
          </div>
          <div class="order-total">
            <span class="label">Total:</span>
            <span class="total">${formatPrice(order.total)}</span>
          </div>
        </div>

        <div class="dispatch-order-glance">
          <div class="dispatch-glance-card">
            <span>Current stage</span>
            <strong>${getStatusLabel(order.status)}</strong>
            <small>${statusSnapshot.eta}</small>
          </div>
          <div class="dispatch-glance-card">
            <span>Payment</span>
            <strong>${paymentLabel}</strong>
            <small>${order.promoCode ? `${order.promoCode} applied` : 'Standard checkout'}</small>
          </div>
          <div class="dispatch-glance-card">
            <span>Ship to</span>
            <strong>${destination}</strong>
            <small>${itemCount} item${itemCount === 1 ? '' : 's'} in this order</small>
          </div>
        </div>

        <div class="dispatch-current-status">
          <div class="dispatch-current-icon">
            <i class="fas fa-location-crosshairs"></i>
          </div>
          <div class="dispatch-current-copy">
            <span>Current Update</span>
            <strong>${statusSnapshot.location}</strong>
            <p>${statusSnapshot.note}</p>
          </div>
          <div class="dispatch-current-eta">
            <span>ETA</span>
            <strong>${statusSnapshot.eta}</strong>
          </div>
        </div>

        <div class="dispatch-timeline">
          <div class="timeline-track">
            <div class="timeline-progress" style="width: ${statusPercentage}%"></div>
          </div>
          <div class="timeline-stages">
            <div class="timeline-stage ${statusStages.currentStage >= 1 ? 'active completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Order Placed</strong>
                <small>Confirmed</small>
              </div>
            </div>
            <div class="timeline-stage ${statusStages.currentStage >= 2 ? 'active completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Packed</strong>
                <small>${statusStages.currentStage >= 2 ? 'Processing' : 'Pending'}</small>
              </div>
            </div>
            <div class="timeline-stage ${statusStages.currentStage >= 3 ? 'active completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Shipped</strong>
                <small>${statusStages.currentStage >= 3 ? 'In Transit' : 'Pending'}</small>
              </div>
            </div>
            <div class="timeline-stage ${statusStages.currentStage >= 4 ? 'active completed' : ''}">
              <div class="stage-dot"></div>
              <div class="stage-label">
                <strong>Delivered</strong>
                <small>${statusStages.currentStage >= 4 ? 'Completed' : 'Pending'}</small>
              </div>
            </div>
          </div>
        </div>

        <div class="dispatch-items">
          ${itemsHTML}
        </div>

        <div class="dispatch-footer">
          <div class="dispatch-footer-main">
            <div class="status-badge status-${order.status}">
              <i class="fas fa-${getStatusIcon(order.status)}"></i>
              <span>${getStatusLabel(order.status)}</span>
            </div>
            <span class="dispatch-inline-note">
              <i class="fas fa-bolt"></i>
              ${nextStepNote}
            </span>
          </div>
          <div class="address-info">
            <i class="fas fa-map-marker-alt"></i>
            <div>
              <strong>${order.shippingAddress?.name || 'Unknown'}</strong>
              <small>${fullAddress}</small>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  ordersList.innerHTML = ordersHTML;
}

