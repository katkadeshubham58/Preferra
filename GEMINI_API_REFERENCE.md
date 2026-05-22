# Gemini API Endpoints - Quick Reference

## Base URL
```
http://localhost:5000/api/gemini
```

## 1. Generate Product Description
```
POST /generate-description
Content-Type: application/json

{
  "productName": "Apple MacBook Air M2",
  "category": "Electronics",
  "price": 89999
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/gemini/generate-description \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Apple MacBook Air M2",
    "category": "Electronics",
    "price": 89999
  }'
```

---

## 2. Generate Product Review
```
POST /generate-review
Content-Type: application/json

{
  "productName": "Nike Air Max 270 Sneakers",
  "category": "Fashion"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/gemini/generate-review \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Nike Air Max 270 Sneakers",
    "category": "Fashion"
  }'
```

---

## 3. Generate Image Prompt
```
POST /generate-image-prompt
Content-Type: application/json

{
  "productName": "Dyson V15 Vacuum",
  "category": "Home & Kitchen"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/gemini/generate-image-prompt \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Dyson V15 Vacuum",
    "category": "Home & Kitchen"
  }'
```

---

## 4. Get AI Recommendations
```
POST /generate-recommendations
Content-Type: application/json

{
  "userPreferences": "Gaming laptop under ₹100000",
  "budget": 100000,
  "category": "Electronics"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/gemini/generate-recommendations \
  -H "Content-Type: application/json" \
  -d '{
    "userPreferences": "Gaming laptop under 100000",
    "budget": 100000,
    "category": "Electronics"
  }'
```

---

## 5. Product Assistant Chat
```
POST /product-assistant
Content-Type: application/json

{
  "message": "What laptop is best for programming?",
  "context": "Electronics > Laptops"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/gemini/product-assistant \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What laptop is best for programming?",
    "context": "Electronics"
  }'
```

---

## 6. Analyze Product
```
POST /analyze-product
Content-Type: application/json

{
  "productName": "Apple MacBook Air M2",
  "specifications": "M2 Chip, 8GB RAM, 256GB SSD, 15-hour battery",
  "pricePoint": 89999
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/gemini/analyze-product \
  -H "Content-Type: application/json" \
  -d '{
    "productName": "Apple MacBook Air M2",
    "specifications": "M2 Chip, 8GB RAM, 256GB SSD",
    "pricePoint": 89999
  }'
```

---

## Frontend Integration Examples

### Example 1: In Product Detail Page
```javascript
async function displayProductDetails(productId) {
  const product = products.find(p => p.id === productId);
  
  // Show generated description
  const description = await generateProductDescription(
    product.name,
    product.category,
    product.price
  );
  
  // Show generated reviews
  const review = await generateProductReview(
    product.name,
    product.category
  );
  
  // Display both
  document.querySelector('.detail-description').innerHTML = description;
  document.querySelector('.customer-review').innerHTML = review;
}
```

### Example 2: AI Recommendations Widget
```javascript
function showRecommendationsWidget() {
  const preferences = prompt('What are you looking for?');
  const budget = prompt('Your budget in ₹?');
  const category = prompt('Category? (Electronics/Fashion/etc)');
  
  getAIRecommendations(preferences, budget, category);
}
```

### Example 3: Chat Widget
```javascript
async function sendChatMessage() {
  const message = document.querySelector('#chat-input').value;
  const response = await productAssistantChat(message);
  document.querySelector('#chat-output').innerHTML = response;
}
```

---

## Response Formats

### Success Response (200)
```json
{
  "success": true,
  "productName": "Product Name",
  "description": "Generated content...",
  "generatedAt": "2024-04-26T10:30:00.000Z"
}
```

### Error Response (400/500)
```json
{
  "error": "Error message",
  "message": "Detailed error description"
}
```

---

## Status Code Reference
- `200`: Success ✓
- `400`: Bad request (missing required fields)
- `500`: Server error (Gemini API error)

---

## Rate Limiting
- Gemini API has usage quotas
- Cache responses for better performance
- Consider implementing request throttling

---

## Testing the APIs

### Using Postman
1. Import this as a collection
2. Set variables: `{{baseUrl}} = http://localhost:5000`
3. Test each endpoint one by one

### Using JavaScript Console
```javascript
// In browser console:
const response = await fetch('http://localhost:5000/api/gemini/generate-description', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    productName: 'Test Product',
    category: 'Electronics',
    price: 50000
  })
});
const data = await response.json();
console.log(data);
```

---

## Troubleshooting API Calls

1. **Port issues**: Make sure backend runs on port 5000
2. **CORS errors**: Already handled in server.js
3. **Timeout errors**: Gemini may take a few seconds, increase timeout if needed
4. **Empty responses**: Check if API key is valid in gemini.js
5. **Invalid JSON**: Ensure proper JSON formatting in request body

---

**API Key:** `AIzaSyBBb_1idy264rIWN9tUkqBUHUvpZg-3ZIQ`
**Docs:** See GEMINI_INTEGRATION_GUIDE.md for full documentation
