# Gemini AI Integration Guide for Preferra E-Commerce

## Installation Steps

### 1. Install Gemini SDK
Run in the backend directory:
```bash
npm install @google/generative-ai
```

### 2. API Key Configuration
The Gemini API key is already configured in `/backend/routes/gemini.js`:
```
API Key: AIzaSyBBb_1idy264rIWN9tUkqBUHUvpZg-3ZIQ
```

### 3. Start Backend Server
```bash
npm start
# or
node server.js
```

## Available Gemini AI Features

### 1. 🎨 Generate Product Description
**Endpoint:** `POST /api/gemini/generate-description`

Generates compelling product descriptions for any item

**Request:**
```json
{
  "productName": "Apple MacBook Air M2",
  "category": "Electronics",
  "price": 89999
}
```

**Frontend Usage:**
```javascript
const description = await generateProductDescription(
  "Apple MacBook Air M2",
  "Electronics",
  89999
);
```

**Response:**
```json
{
  "success": true,
  "productName": "Apple MacBook Air M2",
  "description": "Experience lightning-fast performance with the Apple MacBook Air M2. This ultra-thin laptop combines power and portability with an exceptional 15-hour battery life and stunning Retina display for professionals who demand excellence.",
  "generatedAt": "2024-04-26T10:30:00.000Z"
}
```

---

### 2. ⭐ Generate Product Reviews
**Endpoint:** `POST /api/gemini/generate-review`

Creates authentic-sounding customer reviews with ratings

**Request:**
```json
{
  "productName": "Nike Air Max 270 Sneakers",
  "category": "Fashion"
}
```

**Frontend Usage:**
```javascript
const review = await generateProductReview(
  "Nike Air Max 270 Sneakers",
  "Fashion"
);
```

**Response:**
```json
{
  "success": true,
  "productName": "Nike Air Max 270 Sneakers",
  "review": "Review: Amazing comfort and style! I've been wearing these for a week now and they're perfect for everyday use. The cushioning is exceptional and the design looks premium. Highly recommended!\nRating: 4.8/5\nVerified Buyer: Yes",
  "generatedAt": "2024-04-26T10:30:00.000Z"
}
```

---

### 3. 📸 Generate Image Prompts for Products
**Endpoint:** `POST /api/gemini/generate-image-prompt`

Creates detailed prompts for AI image generators (DALL-E, Midjourney, Stable Diffusion)

**Request:**
```json
{
  "productName": "Dyson V15 Vacuum",
  "category": "Home & Kitchen"
}
```

**Frontend Usage:**
```javascript
const imagePrompt = await generateImagePrompt(
  "Dyson V15 Vacuum",
  "Home & Kitchen"
);
```

**Response:**
```json
{
  "success": true,
  "productName": "Dyson V15 Vacuum",
  "imagePrompt": "Professional product photography of a sleek Dyson V15 cordless vacuum cleaner. The vacuum is displayed against a clean white background with soft studio lighting. The design shows its modern silver and black finish with LED display. The image captures the product at a 45-degree angle to showcase its ergonomic design. Professional e-commerce photography style. High resolution, 4K quality.",
  "usage": "Use this prompt with image generation services like DALL-E, Midjourney, or Stable Diffusion",
  "generatedAt": "2024-04-26T10:30:00.000Z"
}
```

---

### 4. 🎯 Get AI Product Recommendations
**Endpoint:** `POST /api/gemini/generate-recommendations`

Provides personalized product recommendations based on customer preferences

**Request:**
```json
{
  "userPreferences": "Looking for gaming laptop",
  "budget": 100000,
  "category": "Electronics"
}
```

**Frontend Usage:**
```javascript
await getAIRecommendations(
  "Gaming laptop",
  100000,
  "Electronics"
);
```

**Response:**
```json
{
  "success": true,
  "recommendations": "1. Gaming Laptop with RTX GPU | ₹95,000-115,000 | High performance for gaming and content creation\n2. 4K Display Laptop | ₹80,000-100,000 | Perfect for video editing and design work\n3. Compact Ultrabook | ₹70,000-90,000 | Lightweight for gaming on-the-go\n4. Budget Gaming Desktop | ₹85,000-110,000 | More power for your budget\n5. Gaming Tablet + Keyboard | ₹60,000-80,000 | Portable gaming alternative",
  "generatedAt": "2024-04-26T10:30:00.000Z"
}
```

---

### 5. 💬 AI Product Assistant Chat
**Endpoint:** `POST /api/gemini/product-assistant`

Real-time chat assistant for customer product inquiries

**Request:**
```json
{
  "message": "What's a good laptop for programming?",
  "context": "Electronics > Laptops"
}
```

**Frontend Usage:**
```javascript
const response = await productAssistantChat(
  "What's a good laptop for programming?"
);
```

**Response:**
```json
{
  "success": true,
  "userMessage": "What's a good laptop for programming?",
  "assistantResponse": "For programming, I'd recommend a laptop with: at least 8GB RAM (16GB preferred), SSD storage, good keyboard, reliable performance. Our MacBook Air M2, Microsoft Surface Laptop, and Dell XPS series are excellent choices. Would you like specific recommendations within a budget range?",
  "timestamp": "2024-04-26T10:30:00.000Z"
}
```

---

### 6. 📊 Analyze Product Quality
**Endpoint:** `POST /api/gemini/analyze-product`

Provides detailed analysis of product value, strengths, and recommendations

**Request:**
```json
{
  "productName": "Apple MacBook Air M2",
  "specifications": "M2 Chip, 8GB RAM, 256GB SSD, 15-hour battery",
  "pricePoint": 89999
}
```

**Frontend Usage:**
```javascript
const analysis = await analyzeProduct(
  "Apple MacBook Air M2",
  "M2 Chip, 8GB RAM, 256GB SSD",
  89999
);
```

**Response:**
```json
{
  "success": true,
  "productName": "Apple MacBook Air M2",
  "analysis": "Value for Money Assessment: Excellent\nKey Strengths:\n1. Exceptional performance with M2 chip\n2. Excellent battery life (15 hours)\n3. Ultra-thin and portable design\nBest For: Students, professionals, content creators\nComparison Tier: Premium\nPotential Concerns: Limited customization options",
  "timestamp": "2024-04-26T10:30:00.000Z"
}
```

---

## Integration with Product Detail Page

To show AI-generated descriptions in the product detail page:

```javascript
// In openDetail function
const description = await generateProductDescription(
  product.name,
  product.category,
  product.price
);

// Display in detail page
const detailDescription = description || 'This premium product is carefully selected...';
```

---

## Frontend Functions Summary

| Function | Usage | Returns |
|----------|-------|---------|
| `generateProductDescription(name, category, price)` | Generate product description | Promise<string> |
| `generateProductReview(name, category)` | Generate customer review | Promise<string> |
| `generateImagePrompt(name, category)` | Generate image prompt | Promise<string> |
| `getAIRecommendations(prefs, budget, category)` | Get recommendations | Promise<string> |
| `productAssistantChat(message, context)` | Chat with AI assistant | Promise<string> |
| `analyzeProduct(name, specs, price)` | Analyze product | Promise<string> |
| `showProductAnalysis()` | Show analysis UI | void |
| `askForRecommendations()` | Interactive recommendations | void |

---

## Usage Examples

### Example 1: Generate Description for Product
```javascript
const desc = await generateProductDescription(
  "Sony WH-1000XM5 Headphones",
  "Electronics",
  24999
);
console.log(desc);
```

### Example 2: Get Recommendations via Chat
```javascript
const userMessage = "I need a good camera under 50000";
const response = await productAssistantChat(userMessage, "Photography");
console.log(response);
```

### Example 3: Create Multiple Reviews
```javascript
for (let product of productsToReview) {
  const review = await generateProductReview(product.name, product.category);
  console.log(review);
}
```

---

## API Limits & Best Practices

1. **Rate Limiting:** Gemini has reasonable API calls. Use caching for frequently generated content.
2. **Context Limits:** Keep messages and prompts concise for faster responses.
3. **Error Handling:** All functions return `null` on error. Always check responses.
4. **Caching:** Store generated descriptions/reviews to avoid regenerating.

---

## Troubleshooting

**Error: "Failed to generate description"**
- Check API key is valid
- Ensure backend server is running
- Check network connection

**Error: "API rate limit exceeded"**
- Wait a few minutes before retrying
- Implement caching mechanism

**Empty response from Gemini**
- Provide more specific product details
- Check console for detailed error messages

---

## Next Steps

1. ✅ Backend Gemini routes ready
2. ✅ Frontend functions integrated
3. 📝 Add UI buttons for AI features
4. 🔄 Implement caching for performance
5. 📊 Add analytics for AI usage

---

**Need Help?** Check the Console (F12) for detailed error messages and API responses.
