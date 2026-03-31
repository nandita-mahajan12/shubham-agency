import express from 'express';
import Product from '../models/Product.js';
import { authenticateShop } from '../middleware/auth.js';

const router = express.Router();

// GET /api/products/:brandId - Public - Get all products of a brand
router.get('/:brandId', async (req, res) => {
  try {
    const products = await Product.find({ brand: req.params.brandId }).populate(
      'brand'
    );
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// POST /api/products - Protected - Add product to existing brand
router.post('/', authenticateShop, async (req, res) => {
  try {
    const { brandId, productName, packs } = req.body;

    if (!brandId || !productName) {
      return res
        .status(400)
        .json({ error: 'Brand ID and product name are required' });
    }

    const product = new Product({
      name: productName,
      brand: brandId,
      packs: packs || [],
    });

    await product.save();
    await product.populate('brand');

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// DELETE /api/products/:id - Protected - Delete a product
router.delete('/:id', authenticateShop, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// PATCH /api/products/:id/packs - Protected - Add or remove pack sizes
router.patch('/:id/packs', authenticateShop, async (req, res) => {
  try {
    const { packs, action } = req.body;

    if (!packs || !action) {
      return res
        .status(400)
        .json({ error: 'Packs array and action (add/remove) are required' });
    }

    let product;

    if (action === 'add') {
      product = await Product.findByIdAndUpdate(
        req.params.id,
        {
          $addToSet: { packs: { $each: packs } },
        },
        { new: true }
      );
    } else if (action === 'remove') {
      product = await Product.findByIdAndUpdate(
        req.params.id,
        {
          $pullAll: { packs: packs },
        },
        { new: true }
      );
    } else {
      return res.status(400).json({ error: 'Invalid action. Use "add" or "remove"' });
    }

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update packs' });
  }
});

export default router;
