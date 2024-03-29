'use strict';

const lines = require('../repos/deal_products');

// Quote a deal from its product lines with an optional percentage discount.
function quote(store, dealId, discountPct) {
  const subtotal = lines.byDeal(store, dealId).reduce((a, l) => a + Number(l.unit_cents) * Number(l.quantity), 0);
  const discount = Math.round(subtotal * ((discountPct || 0) / 100));
  return { subtotal, discount, total: subtotal - discount };
}

module.exports = { quote };
