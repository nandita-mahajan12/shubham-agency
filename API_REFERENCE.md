# API Reference - Shubham Agency

Quick reference for all API endpoints and operations.

## Base URL
```
http://localhost:5002/api
```

## 🔐 Authentication
All protected endpoints require this header:
```
x-shop-password: shubham123
```

---

## PUBLIC ENDPOINTS

### 1. Get All Brands
```http
GET /brands
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Everest",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### 2. Get Products by Brand
```http
GET /products/{brandId}
```

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Chola Masala",
    "brand": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Everest"
    },
    "packs": ["50g", "100g", "200g"],
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

---

## PROTECTED ENDPOINTS

### 1. Create Brand with Product
```http
POST /brands/full
Content-Type: application/json
x-shop-password: shubham123
```

**Request Body:**
```json
{
  "brandName": "Everest",
  "productName": "Chola Masala",
  "packs": ["50g", "100g"]
}
```

**Response:**
```json
{
  "brand": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Everest"
  },
  "product": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Chola Masala",
    "brand": "507f1f77bcf86cd799439011",
    "packs": ["50g", "100g"]
  }
}
```

### 2. Add Product to Brand
```http
POST /products
Content-Type: application/json
x-shop-password: shubham123
```

**Request Body:**
```json
{
  "brandId": "507f1f77bcf86cd799439011",
  "productName": "Garam Masala",
  "packs": ["100g", "500g"]
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "name": "Garam Masala",
  "brand": "507f1f77bcf86cd799439011",
  "packs": ["100g", "500g"],
  "createdAt": "2024-01-15T11:00:00Z",
  "updatedAt": "2024-01-15T11:00:00Z"
}
```

### 3. Update Product Pack Sizes
```http
PATCH /products/{productId}/packs
Content-Type: application/json
x-shop-password: shubham123
```

**Request Body (Add Packs):**
```json
{
  "packs": ["250g", "1kg"],
  "action": "add"
}
```

**Request Body (Remove Packs):**
```json
{
  "packs": ["50g"],
  "action": "remove"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "Chola Masala",
  "brand": "507f1f77bcf86cd799439011",
  "packs": ["100g", "200g", "250g", "1kg"],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T11:15:00Z"
}
```

### 4. Delete Product
```http
DELETE /products/{productId}
x-shop-password: shubham123
```

**Response:**
```json
{
  "message": "Product deleted successfully"
}
```

---

## Error Responses

### 401 Unauthorized (Missing Password)
```json
{
  "error": "Shop password is required"
}
```

### 403 Forbidden (Wrong Password)
```json
{
  "error": "Invalid shop password"
}
```

### 400 Bad Request
```json
{
  "error": "Brand name and product name are required"
}
```

### 404 Not Found
```json
{
  "error": "Product not found"
}
```

### 500 Server Error
```json
{
  "error": "Failed to fetch brands"
}
```

---

## cURL Examples

### Create Brand with Product
```bash
curl -X POST http://localhost:5002/api/brands/full \
  -H "Content-Type: application/json" \
  -H "x-shop-password: shubham123" \
  -d '{
    "brandName": "MDH",
    "productName": "Meat Masala",
    "packs": ["50g", "100g"]
  }'
```

### Get All Brands
```bash
curl http://localhost:5002/api/brands
```

### Add Product
```bash
curl -X POST http://localhost:5002/api/products \
  -H "Content-Type: application/json" \
  -H "x-shop-password: shubham123" \
  -d '{
    "brandId": "507f1f77bcf86cd799439011",
    "productName": "Chaat Masala",
    "packs": ["100g"]
  }'
```

### Remove Pack Size
```bash
curl -X PATCH http://localhost:5002/api/products/507f1f77bcf86cd799439012/packs \
  -H "Content-Type: application/json" \
  -H "x-shop-password: shubham123" \
  -d '{
    "packs": ["50g"],
    "action": "remove"
  }'
```

### Delete Product
```bash
curl -X DELETE http://localhost:5002/api/products/507f1f77bcf86cd799439012 \
  -H "x-shop-password: shubham123"
```

---

## Testing with Postman

1. Open Postman and import endpoints
2. Create a collection and add above requests
3. Set up a global variable for password:
   - `{{password}}` = `shubham123`
4. Use `{{password}}` in headers
5. Test all endpoints

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200  | Success |
| 201  | Created |
| 400  | Bad Request |
| 401  | Unauthorized |
| 403  | Forbidden |
| 404  | Not Found |
| 500  | Server Error |

---

## Rate Limiting

Currently no rate limiting implemented. Add for production use.

## Next Steps for Production

- [ ] Add rate limiting
- [ ] Add input validation
- [ ] Add database indexing
- [ ] Add logging
- [ ] Add request/response compression
- [ ] Add API documentation (Swagger)
- [ ] Add tests (Jest, Mocha)
- [ ] Add caching (Redis)
- [ ] Add pagination
- [ ] Add search functionality
