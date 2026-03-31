# Shubham Agency - Frontend

React + Vite frontend for the grocery shop catalog system.

## Features

- Browse all brands
- View products by brand
- Admin panel to manage brands and products
- Add/Remove pack sizes
- Clean, responsive UI

## Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The app will open at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

This generates optimized files in the `dist/` folder.

## Pages

### Home (`/`)
- Display all brands in a grid
- Each brand shows with first letter as logo
- Click to view brand details

### Brand Details (`/brand/:brandId`)
- Show all products of selected brand
- Display pack sizes for each product
- Back button to return to home

### Admin (`/admin`)
- Protected route (requires shop password)
- Create new brand with first product
- Add product to existing brand
- Manage pack sizes (add/remove)
- Delete products

## Configuration

The API base URL is set to `http://localhost:5002/api`. Update it in:
- `src/utils/api.js` - Change `API_BASE_URL`

## Admin Password

Default password for admin panel: `shubham123` (set in backend .env)
