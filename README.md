# Preferra

[![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-ff6b35)](./frontend)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-1f2937)](./backend)
[![Database](https://img.shields.io/badge/Database-MongoDB-22c55e)](./backend/config/db.js)
[![Status](https://img.shields.io/badge/Status-Active%20Development-2563eb)](https://github.com/katkadeshubham58/Preferra)

Preferra is a modern full-stack e-commerce experience with a rich storefront, interactive product browsing, cart and wishlist flows, checkout and dispatch tracking, dynamic product imagery, and optional AI-powered shopping assistance.

## Highlights

- Responsive storefront with category-driven browsing, search, sorting, and filters
- Product cards with pricing, ratings, quick compare, wishlist, and cart actions
- Product detail experience with comparison insights and AI-assisted content hooks
- Checkout flow with promo codes, multiple payment methods, and order summary
- Order and dispatch tracking with timeline-based shipment updates
- Authentication, cart, wishlist, and order APIs backed by Express and MongoDB
- Local product image fallback with optional Unsplash image hydration
- Optional Gemini-powered product description, review, recommendation, and assistant routes

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | HTML5, CSS3, Vanilla JavaScript, Font Awesome, Google Fonts |
| Backend | Node.js, Express, CORS, dotenv, Mongoose |
| Data | MongoDB |
| Media | Local product images, Unsplash API fallback |
| AI | Google Gemini integration via backend routes |

## Project Structure

```text
Preferra/
|-- frontend/
|   |-- index.html
|   |-- style.css
|   |-- script.js
|   |-- payment.css
|   `-- payment.js
|-- backend/
|   |-- server.js
|   |-- package.json
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |-- data/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- services/
|   `-- utils/
|-- pictures/
|-- README.md
`-- .gitignore
```

## Core Features

### Storefront

- Hero banners, featured sections, category navigation, and responsive layouts
- Product search, category filters, price filters, rating filters, and sort options
- Product cards with live price formatting, corrected ratings, and visual badges
- Price comparison modal with estimated cross-platform deal insights

### Shopper Flow

- Sign up, sign in, session restore, and logout
- Persistent wishlist and cart flows
- Checkout with promo codes, card/UPI/wallet/net banking/COD options
- Order placement and dispatch status timeline

### Backend Services

- Product listing API
- Cart, wishlist, auth, and orders APIs
- Rate limiting middleware
- Dynamic image resolution from local assets and Unsplash
- Optional AI endpoints for recommendations and product assistance

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/katkadeshubham58/Preferra.git
cd Preferra
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create `backend/.env` from `backend/.env.example` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/preferra
GEMINI_API_KEY=your_gemini_api_key
UNSPLASH_ACCESS_KEY=your_unsplash_access_key
FALLBACK_IMAGE_URL=https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80
RATE_LIMIT_WINDOW_MS=60000
RATE_LIMIT_MAX_REQUESTS=60
```

### 4. Start the backend

```bash
cd backend
npm start
```

For development:

```bash
npm run dev
```

### 5. Run the frontend

From the project root:

```bash
cd frontend
python -m http.server 3000
```

Then open:

```text
http://localhost:3000
```

## API Overview

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/signin`
- `GET /api/auth/verify/:sessionId`
- `POST /api/auth/logout`

### Products

- `GET /api/products`

### Cart

- `POST /api/cart/add`
- `GET /api/cart/:userId`
- `POST /api/cart/remove`
- `POST /api/cart/update`
- `POST /api/cart/clear/:userId`

### Wishlist

- `POST /api/wishlist/add`
- `GET /api/wishlist/:userId`
- `POST /api/wishlist/remove`

### Orders

- `POST /api/orders/create`
- `GET /api/orders/user/:userId`
- `GET /api/orders/:orderId`
- `POST /api/orders/status/:orderId`

### AI Routes

These routes are available only when `GEMINI_API_KEY` is configured and the Gemini package is installed.

- `POST /api/gemini/generate-description`
- `POST /api/gemini/generate-image-prompt`
- `POST /api/gemini/generate-review`
- `POST /api/gemini/generate-recommendations`
- `POST /api/gemini/product-assistant`
- `POST /api/gemini/analyze-product`

## Notes

- `backend/.env` is intentionally ignored and should never be committed
- `backend/node_modules` is ignored; install dependencies locally with `npm install`
- Product imagery first checks the local `pictures/` directory, then optionally falls back to Unsplash
- The Gemini routes are registered as optional functionality in the backend bootstrap

## Roadmap

- Add real marketplace integrations for live comparison prices
- Add admin inventory and order management
- Add payment gateway integration
- Add product review submission from real users
- Add deployment configuration and CI

## Author

Built by Shubham Katkade.
