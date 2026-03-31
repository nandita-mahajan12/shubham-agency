# Shubham Agency - Complete MERN Stack

A modern grocery shop catalog system built with MongoDB, Express.js, React, and Node.js.

## 📁 Project Structure

```
Shubham Agency Website/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── Brand.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── brands.js
│   │   └── products.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── BrandDetails.jsx
    │   │   ├── Admin.jsx
    │   │   └── *.css
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── README.md
```

## ⚙️ Requirements

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## 🚀 Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and shop password
npm run dev
```

Server runs on `http://localhost:5002`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs on `http://localhost:5173`

## 📊 Database Schema

### Brand
```javascript
{
  _id: ObjectId,
  name: String (unique),
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```javascript
{
  _id: ObjectId,
  name: String,
  brand: ObjectId (ref: Brand),
  packs: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## 🔌 API Endpoints

### Public Endpoints

- `GET /api/brands` - Get all brands sorted by name
- `GET /api/products/:brandId` - Get products of a brand

### Protected Endpoints (Require `x-shop-password` header)

- `POST /api/brands/full` - Create brand with first product
- `POST /api/products` - Add product to existing brand
- `DELETE /api/products/:id` - Delete a product
- `PATCH /api/products/:id/packs` - Add/remove pack sizes

## 🔐 Authentication

All protected routes require the header:
```
x-shop-password: <SHOP_PASSWORD>
```

Default password: `shubham123` (change in `.env`)

## 💾 Environment Variables

### Backend (.env)
```
PORT=5002
MONGODB_URI=mongodb://localhost:27017/shubham_agency
SHOP_PASSWORD=shubham123
```

### Frontend
API base URL: `src/utils/api.js`
```javascript
const API_BASE_URL = 'http://localhost:5002/api';
```

## 🎨 Features

✅ Browse grocery brands
✅ View products by brand
✅ See pack sizes for products
✅ Admin authentication
✅ Create brands and products
✅ Manage pack sizes
✅ Delete products
✅ Responsive design
✅ Clean, modern UI

## 📝 Example Usage

### Create a Brand with Product

```bash
curl -X POST http://localhost:5002/api/brands/full \
  -H "Content-Type: application/json" \
  -H "x-shop-password: shubham123" \
  -d '{
    "brandName": "Everest",
    "productName": "Chola Masala",
    "packs": ["50g", "100g", "200g"]
  }'
```

### Get All Brands

```bash
curl http://localhost:5002/api/brands
```

### Get Products of a Brand

```bash
curl http://localhost:5002/api/products/{brandId}
```

## 🔧 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running (`mongod` command)
- Check MONGODB_URI in `.env`

### CORS Error
- Ensure backend CORS is properly configured
- Check API base URL in frontend

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: Change port in `vite.config.js`

## 📦 Dependencies

### Backend
- express
- mongoose
- dotenv
- cors

### Frontend
- react
- react-dom
- react-router-dom

## 🎓 Beginner-Friendly Notes

- All code is well-structured and commented
- File organization follows best practices
- Error handling included throughout
- Validation on both frontend and backend
- Clean CSS with no external dependencies

## 📚 Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)

## 📄 License

ISC
