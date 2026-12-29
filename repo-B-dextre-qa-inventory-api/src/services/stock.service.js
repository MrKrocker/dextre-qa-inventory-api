const _ = require('lodash');

const stock = { 'WIDGET-RED': 40, 'WIDGET-BLUE': 0 };

function getStock(sku) {
  return _.has(stock, sku) ? stock[sku] : null;
}

module.exports = { getStock };
