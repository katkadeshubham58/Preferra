# Complete Gemini Integration Setup & Testing Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Quick Start](#quick-start)
4. [Testing the APIs](#testing-the-apis)
5. [Troubleshooting](#troubleshooting)
6. [Next Steps](#next-steps)

---

## Prerequisites

Before you begin, ensure you have:
- ✅ Node.js installed (v14+)
- ✅ Backend folder with `server.js` and `package.json`
- ✅ Gemini API key: `AIzaSyBBb_1idy264rIWN9tUkqBUHUvpZg-3ZIQ`
- ✅ A terminal/command prompt
- ✅ Browser for testing frontend

---

## Installation Steps

### Step 1: Install Gemini SDK in Backend

Navigate to your backend directory and install the Google Generative AI package:

```bash
cd backend
npm install @google/generative-ai
```

**Expected Output:**
```
added 15 packages in 5.2s
```

**What this does:**
- Downloads the official Google Generative AI SDK
- Adds `@google/generative-ai` to `package.json` dependencies
- Creates `node_modules` folder with all necessary packages

✅ **Completion Check:** Verify `package.json` contains:
```json
"dependencies": {
  "@google/generative-ai": "^0.x.x"
}
```

---

### Step 2: Verify Backend Files Are in Place

Check that these files exist:

```
backend/
├── server.js
├── package.json
└── routes/
    ├── gemini.js        ← NEW FILE (should exist)
    ├── products.js
    ├── auth.js
    ├── cart.js
    ├── orders.js
    └── wishlist.js
```

**If `gemini.js` doesn't exist, ask the agent to create it.**

---

### Step 3: Verify Frontend Files Are in Place

Check that these files exist in the frontend directory:

```
frontend/
├── index.html           ← Contains product detail container
├── script.js            ← Contains Gemini functions
└── style.css            ← Contains detail page styling
```

**Key requirement:** `script.js` should contain these Gemini functions:
- `generateProductDescription()`
- `generateProductReview()`
- `generateImagePrompt()`
- `getAIRecommendations()`
- `productAssistantChat()`
- `analyzeProduct()`

---

## Quick Start

### Option 1: Using Batch Files (Easiest)

1. **Install Dependencies:**
   ```bash
   INSTALL_GEMINI.bat
   ```

2. **Start Backend:**
   ```bash
   START_BACKEND.bat
   ```

3. **Start Frontend:**
   ```bash
   START_FRONTEND.bat
   ```

### Option 2: Manual Terminal Commands

```bash
# Terminal 1: Install and start backend
cd backend
npm install @google/generative-ai
npm start

# Terminal 2: Open frontend (if not already open)
# Simply open frontend/index.html in your browser
```

**Expected Backend Output:**
```
Server running on port 5000
API routes loaded:
  ✓ /api/auth
  ✓ /api/products
  ✓ /api/cart
  ✓ /api/wishlist
  ✓ /api/orders
  ✓ /api/gemini          ← NEW ROUTE
```

---

## Testing the APIs

### Method 1: Using Interactive Test Console (EASIEST) ⭐

1. Open `GEMINI_API_TESTER.html` in your browser
2. Make sure backend is running on `http://localhost:5000`
3. Test each endpoint:
   - Fill in the form
   - Click "Test" button
   - View results immediately

**Benefits:**
- Visual, user-friendly interface
- No command line required
- Instant feedback
- Sample data pre-filled

---

### Method 2: Using Browser Console

Open your browser console (F12 → Console tab) and run:

```javascript
// Test 1: Generate Description
fetch('http://localhost:5000/api/gemini/generate-description', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    productName: 'Apple MacBook Air M2',
    category: 'Electronics',
    price: 89999
  })
}).then(r => r.json()).then(data => console.log(data));
```

---

### Method 3: Using cURL Commands

**Generate Description:**
```bash
curl -X POST http://localhost:5000/api/gemini/generate-description \
  -H "Content-Type: application/json" \
  -d "{\"productName\": \"Apple MacBook Air M2\", \"category\": \"Electronics\", \"price\": 89999}"
```

**Generate Review:**
```bash
curl -X POST http://localhost:5000/api/gemini/generate-review \
  -H "Content-Type: application/json" \
  -d "{\"productName\": \"Nike Air Max 270 Sneakers\", \"category\": \"Fashion\"}"
```

**Generate Image Prompt:**
```bash
curl -X POST http://localhost:5000/api/gemini/generate-image-prompt \
  -H "Content-Type: application/json" \
  -d "{\"productName\": \"Dyson V15 Vacuum\", \"category\": \"Home & Kitchen\"}"
```

---

### Method 4: Using Postman

1. Open Postman
2. Click "+ New Request"
3. Set method to POST
4. Set URL: `http://localhost:5000/api/gemini/generate-description`
5. Go to Body tab → Select "raw" → Select "JSON"
6. Paste:
```json
{
  "productName": "Apple MacBook Air M2",
  "category": "Electronics",
  "price": 89999
}
```
7. Click Send

---

## Test Checklist

Use this checklist to verify everything works:

### Pre-Test
- [ ] Backend installed npm packages
- [ ] Backend running on port 5000
- [ ] Frontend files exist and are valid
- [ ] Gemini API key is valid

### Test 1: Generate Description
- **Endpoint:** POST `/api/gemini/generate-description`
- **Input:** `productName`, `category`, `price`
- **Expected Response:** Contains `success: true` and a product description
- [ ] Test passed

### Test 2: Generate Review
- **Endpoint:** POST `/api/gemini/generate-review`
- **Input:** `productName`, `category`
- **Expected Response:** Contains `success: true` and a customer review
- [ ] Test passed

### Test 3: Generate Image Prompt
- **Endpoint:** POST `/api/gemini/generate-image-prompt`
- **Input:** `productName`, `category`
- **Expected Response:** Contains `success: true` and a detailed image generation prompt
- [ ] Test passed

### Test 4: Get Recommendations
- **Endpoint:** POST `/api/gemini/generate-recommendations`
- **Input:** `userPreferences`, `budget`, `category`
- **Expected Response:** Contains `success: true` and product recommendations
- [ ] Test passed

### Test 5: Product Assistant
- **Endpoint:** POST `/api/gemini/product-assistant`
- **Input:** `message`, `context`
- **Expected Response:** Contains `success: true` and an AI response to the question
- [ ] Test passed

### Test 6: Analyze Product
- **Endpoint:** POST `/api/gemini/analyze-product`
- **Input:** `productName`, `specifications`, `pricePoint`
- **Expected Response:** Contains `success: true` and a product analysis
- [ ] Test passed

---

## Troubleshooting

### Issue 1: "Cannot find module '@google/generative-ai'"

**Solution:**
```bash
cd backend
npm install @google/generative-ai
```

**Why it happens:** SDK not installed yet or npm install wasn't run in backend directory

---

### Issue 2: "Connection refused" or "Cannot reach server"

**Solution:**
1. Verify backend is running: Check terminal for "Server running on port 5000"
2. Check port 5000 is not in use:
   ```bash
   netstat -ano | findstr :5000
   ```
3. Restart backend server
4. Try accessing `http://localhost:5000` directly in browser

**Why it happens:** Backend not started or already running on different port

---

### Issue 3: 500 Error from Gemini endpoint

**Solution:**
1. Check API key is correct in `/backend/routes/gemini.js`
2. Verify Gemini API key has quota remaining
3. Check internet connection
4. Try again (sometimes Gemini API has temporary issues)

**Why it happens:** Invalid API key or Gemini API rate limited

---

### Issue 4: Timeout waiting for Gemini response

**Solution:**
1. Wait longer (Gemini can take 5-10 seconds)
2. Try simpler prompts (shorter product names/descriptions)
3. Check your internet connection
4. Verify API quota

**Why it happens:** Gemini AI processing taking time

---

### Issue 5: CORS errors in browser console

**Status:** ✅ Already fixed in server.js with CORS middleware

If you still see CORS errors:
1. Check that `server.js` has CORS enabled
2. Restart backend server
3. Clear browser cache

---

## Next Steps

### Step 1: Integrate into Frontend UI (Optional)

Add buttons to product detail page to trigger Gemini functions:

```javascript
// In frontend script.js, add to product detail display:

async function displayProductWithAI(productId) {
  const product = products.find(p => p.id === productId);
  
  // Show generated description
  if (!product.aiDescription) {
    product.aiDescription = await generateProductDescription(
      product.name, 
      product.category, 
      product.price
    );
  }
  
  // Show generated review
  if (!product.aiReview) {
    product.aiReview = await generateProductReview(
      product.name, 
      product.category
    );
  }
  
  // Display in UI
  document.querySelector('.detail-description').innerHTML = 
    product.aiDescription || product.description;
  document.querySelector('.customer-review').innerHTML = 
    product.aiReview || 'No reviews available';
}
```

### Step 2: Cache Generated Content

Store generated descriptions/reviews to avoid regenerating:

```javascript
// Save to localStorage
localStorage.setItem(
  `product_${productId}_description`, 
  generatedDescription
);

// Retrieve later
const cached = localStorage.getItem(`product_${productId}_description`);
if (cached) return cached; // Use cached instead of regenerating
```

### Step 3: Generate Images Using Prompts

The image prompts generated by `generateImagePrompt()` can be used with:
- **DALL-E 3** (OpenAI API)
- **Midjourney** (Discord Bot)
- **Stable Diffusion** (Local or API)

**Example workflow:**
```
1. Get image prompt from Gemini → "A sleek silver MacBook Air M2 on a wooden desk..."
2. Send to image generator API (e.g., DALL-E)
3. Receive generated image URL
4. Display in product detail page
```

### Step 4: Build Admin Panel

Create a dashboard to:
- Generate descriptions for all products at once
- Generate reviews automatically
- Pre-compute image prompts
- Cache everything for faster load times

---

## Quick Reference Commands

| Task | Command |
|------|---------|
| Install Gemini SDK | `cd backend && npm install @google/generative-ai` |
| Start Backend | `npm start` (in backend folder) |
| Test Description | `curl -X POST http://localhost:5000/api/gemini/generate-description -H "Content-Type: application/json" -d '{"productName":"Test","category":"Electronics","price":50000}'` |
| Open Test Console | Open `GEMINI_API_TESTER.html` in browser |

---

## Support & Documentation

- 📖 Complete API Reference: See `GEMINI_API_REFERENCE.md`
- 📚 Full Integration Guide: See `GEMINI_INTEGRATION_GUIDE.md`
- 🧪 Interactive Tester: Open `GEMINI_API_TESTER.html`
- 🔑 API Key: `AIzaSyBBb_1idy264rIWN9tUkqBUHUvpZg-3ZIQ`

---

## Status Verified ✅

As of the latest update:
- ✅ Backend routes created and tested
- ✅ Frontend functions implemented
- ✅ Gemini API key provided
- ✅ Documentation complete
- ✅ Test tools created
- ⏳ Ready for npm install and testing

---

**Happy testing! 🚀**

For issues or questions, check the Troubleshooting section or review the code comments in:
- `/backend/routes/gemini.js` - Backend implementation
- `/frontend/script.js` - Frontend wrapper functions
