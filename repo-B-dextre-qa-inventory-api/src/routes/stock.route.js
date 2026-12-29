const express = require('express');
const stockService = require('../services/stock.service');

const router = express.Router();

router.get('/:sku', (req, res) => {
  const level = stockService.getStock(req.params.sku);
  if (level === null) {
    return res.status(404).json({ error: { code: 'SKU_NOT_FOUND', message: 'Unknown SKU' } });
  }
  res.json({ sku: req.params.sku, available: level });
});

module.exports = router;
