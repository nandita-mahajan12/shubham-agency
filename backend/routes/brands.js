import express from 'express';
import Brand from '../models/Brand.js';
import Product from '../models/Product.js';
import { authenticateShop } from '../middleware/auth.js';

const router = express.Router();

// GET /api/brands - Public - Get all brands sorted by name
router.get('/', async (req, res) => {
  try {
    const brands = await Brand.find().sort({ name: 1 });
    res.json(brands);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch brands' });
  }
});

// POST /api/brands/full - Protected - Create brand with first product
router.post('/full', authenticateShop, async (req, res) => {
  try {
    const { brandName, productName, packs } = req.body;

    // Validation
    if (!brandName || !productName) {
      return res
        .status(400)
        .json({ error: 'Brand name and product name are required' });
    }

    // Check if brand already exists
    const existingBrand = await Brand.findOne({ name: brandName });
    if (existingBrand) {
      return res.status(400).json({ error: 'Brand already exists' });
    }

    // Create brand
    const brand = new Brand({ name: brandName });
    await brand.save();

    // Create product
    const product = new Product({
      name: productName,
      brand: brand._id,
      packs: packs || [],
    });
    await product.save();

    res.status(201).json({
      brand,
      product,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create brand and product' });
  }
});

export default router;
