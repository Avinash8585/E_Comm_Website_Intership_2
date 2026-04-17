# NovaCart - Premium E-Commerce Platform

Production-ready full-stack e-commerce application with modern UI, JWT auth, role-based access control, cart/checkout flow, order history and admin dashboard.

## Stack
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- Backend: Node.js + Express + Mongoose
- Auth: JWT + bcrypt
- Payments: Stripe-ready checkout (demo fallback supported)

## Core Features
- Animated intro landing page
- Debounced search with filtering (category, price, rating)
- Pagination
- Cart persistence (localStorage + backend sync)
- Checkout with shipping address and order creation
- Order history for users
- Admin dashboard for product management and insights
- Admin-only APIs for users/orders/products management
- Product reviews support

## Folder Structure
- `frontend/`
  - `src/components` reusable UI blocks
  - `src/pages` route-level pages
  - `src/context` auth/cart/toast providers
- `backend/`
  - `src/models` domain models
  - `src/routes` REST endpoints
  - `src/middleware` auth/roles
  - `src/data` seed logic

## Local Setup
1. Install packages:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
2. Create env files:
   - copy `backend/.env.example` -> `backend/.env`
   - copy `frontend/.env.example` -> `frontend/.env`
3. Start backend:
   - `cd backend && npm run dev`
4. Start frontend:
   - `cd frontend && npm run dev`

## Seeded Accounts
- Admin user:
  - Email: `admin@novacart.com`
  - Password: `Admin@123`

## API Documentation (Basic)
- Auth
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `GET /api/auth/me` (auth)
- Products
  - `GET /api/products?search=&category=&minPrice=&maxPrice=&rating=&page=&limit=`
  - `GET /api/products/categories`
  - `POST /api/products` (admin)
  - `PUT /api/products/:id` (admin)
  - `DELETE /api/products/:id` (admin)
  - `POST /api/products/:id/reviews` (auth)
- Cart
  - `GET /api/cart` (auth)
  - `POST /api/cart/add` (auth)
  - `PATCH /api/cart/:productId` (auth)
  - `DELETE /api/cart/:productId` (auth)
- Orders / Checkout
  - `POST /api/checkout/create-intent` (auth)
  - `GET /api/orders/mine` (auth)
  - `GET /api/orders` (admin)
- Users
  - `GET /api/users` (admin)
  - `PATCH /api/users/:id/role` (admin)

## Deployment
- Frontend: Netlify (`frontend/netlify.toml` included)
- Backend: Render (`backend/render.yaml` included)
- Database: MongoDB Atlas

Set `VITE_API_URL` on frontend hosting to your backend URL + `/api`.
