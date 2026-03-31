# SETUP GUIDE - Shubham Agency MERN Stack

Complete step-by-step guide to run the Shubham Agency project.

## Prerequisites

Make sure you have installed:
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MongoDB** (local or cloud account) - [Download](https://www.mongodb.com/try/download/community) or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** (optional) - [Download](https://git-scm.com/)

Check installation:
```bash
node --version
npm --version
```

## Step 1: MongoDB Setup

### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
   - **Windows**: MongoDB should auto-start or start manually from Services
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongodb`

### Option B: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create a cluster
4. Create a database user
5. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/shubham_agency?retryWrites=true&w=majority`

## Step 2: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (copy from example)
cp .env.example .env
```

### Edit .env file:

**For Local MongoDB:**
```
PORT=5002
MONGODB_URI=mongodb://localhost:27017/shubham_agency
SHOP_PASSWORD=shubham123
```

**For MongoDB Atlas:**
```
PORT=5002
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shubham_agency?retryWrites=true&w=majority
SHOP_PASSWORD=shubham123
```

### Start Backend:
```bash
npm run dev
```

Expected output:
```
MongoDB Connected: localhost
Server running on http://localhost:5002
```

## Step 3: Frontend Setup

Open **new terminal** and:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Expected output:
```
  VITE v4.5.0  ready in 100 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

## Step 4: Access the Application

Open your browser and go to:
- **Home Page**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin

Default password: `shubham123`

## Step 5: Test the Application

### Via Web UI:

1. Go to Admin Panel (`http://localhost:5173/admin`)
2. Enter password: `shubham123`
3. Click "Create Brand & Product":
   - Brand name: `Everest`
   - Product name: `Chola Masala`
   - Pack sizes: `50g, 100g, 200g`
4. Click "Create Brand & Product"
5. Go back to Home page and click on "Everest" brand
6. You should see the product with pack sizes

### Via API (curl or Postman):

1. **Get all brands:**
```bash
curl http://localhost:5002/api/brands
```

2. **Create brand with product:**
```bash
curl -X POST http://localhost:5002/api/brands/full \
  -H "Content-Type: application/json" \
  -H "x-shop-password: shubham123" \
  -d '{
    "brandName": "MDH",
    "productName": "Garam Masala",
    "packs": ["100g", "200g"]
  }'
```

3. **Get products of a brand:**
```bash
# Copy the brandId from previous response
curl http://localhost:5002/api/products/{brandId}
```

## Troubleshooting

### MongoDB Connection Error
**Error**: `ConnectionError` or `connect ECONNREFUSED`

**Solution**:
- Ensure MongoDB is running
- Check MONGODB_URI in `.env`
- If using Atlas, check internet connection

### Port Already in Use
**Error**: `listen EADDRINUSE: address already in use :::5002`

**Solution**:
```bash
# Find process using port 5002
netstat -ano | findstr :5002  # Windows
lsof -i :5002                 # Mac/Linux

# Kill the process (replace PID)
taskkill /PID <PID> /F        # Windows
kill -9 <PID>                 # Mac/Linux
```

Or change port in `.env`:
```
PORT=5003
```

### CORS Error
**Error**: `Access to XMLHttpRequest blocked by CORS`

**Solution**:
- Ensure backend is running on `http://localhost:5002`
- Check API_BASE_URL in `frontend/src/utils/api.js` matches backend

### Module Not Found
**Error**: `Cannot find module 'express'`

**Solution**:
```bash
# Go to that folder and reinstall
npm install
```

### Vite Port Error
**Error**: `Port 5173 is in use`

**Solution**: Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 5174,  // Change to different port
}
```

## File Structure Recap

```
backend/
  ├── config/database.js         # MongoDB connection
  ├── models/                    # Data schemas
  ├── routes/                    # API endpoints
  ├── middleware/auth.js         # Authentication
  ├── server.js                  # Main server
  └── package.json               # Dependencies

frontend/
  ├── src/
  │   ├── pages/                 # Page components
  │   ├── utils/api.js           # API calls
  │   ├── App.jsx                # Main app
  │   └── index.css              # Global styles
  └── package.json               # Dependencies
```

## Next Steps

1. Customize the shop password in backend `.env`
2. Modify colors in CSS files if needed
3. Add more brands and products
4. Deploy to production (Heroku, Vercel, etc.)

## Common Commands

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Build for production
npm run build

# Stop servers
Ctrl + C
```

## Getting Help

If you encounter issues:
1. Check console errors
2. Verify all prerequisites are installed
3. Ensure MongoDB is running
4. Check port numbers
5. Review error messages carefully

## Security Notes

⚠️ **For Production:**
- Change default password in `.env`
- Use strong MongoDB password
- Add input validation
- Use HTTPS
- Set proper CORS origins
- Add rate limiting
- Use environment variables for secrets

## Support

For questions about:
- **Express**: https://expressjs.com/
- **MongoDB**: https://docs.mongodb.com/
- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/
