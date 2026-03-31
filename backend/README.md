# Shubham Agency - Backend

Express.js + MongoDB backend for the grocery shop catalog system.

## Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB URI and shop password.

5. Start the server:
   ```bash
   npm run dev
   ```

Server will run on `http://localhost:5002`

## API Endpoints

### Brands (Public)
- `GET /api/brands` - Get all brands sorted by name

### Brands (Protected)
- `POST /api/brands/full` - Create brand with first product
  - Header: `x-shop-password: <password>`
  - Body: `{ brandName, productName, packs }`

### Products (Public)
- `GET /api/products/:brandId` - Get products of a brand

### Products (Protected)
- `POST /api/products` - Add product to brand
  - Header: `x-shop-password: <password>`
  - Body: `{ brandId, productName, packs }`
- `DELETE /api/products/:id` - Delete product
  - Header: `x-shop-password: <password>`
- `PATCH /api/products/:id/packs` - Add/remove pack sizes
  - Header: `x-shop-password: <password>`
  - Body: `{ packs: [...], action: "add" or "remove" }`
