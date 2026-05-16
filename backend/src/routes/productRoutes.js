const express = require('express');
const router = express.Router();
const logger = require('../utils/logger');
const Product = require('../models/Product');

// Get all products with pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Product.findAndCountAll({
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      products: rows
    });
  } catch (err) {
    logger.error('Error fetching products: %s', err.message);
    res.status(500).json({ error: '无法获取产品列表 (Cannot fetch products)' });
  }
});

// Create a product (for seeding/admin)
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    logger.error('Error creating product: %s', err.message);
    res.status(500).json({ error: '创建产品失败 (Failed to create product)' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: '未找到该产品 (Product not found)' });
    }
    res.json(product);
  } catch (err) {
    logger.error('Error fetching product %s: %s', req.params.id, err.message);
    res.status(500).json({ error: '获取产品详情失败 (Failed to fetch product)' });
  }
});

module.exports = router;
