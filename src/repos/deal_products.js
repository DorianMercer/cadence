'use strict';

// Repository for `deal_products`.
function create(store, data) {
  return store.insert('deal_products', {
    deal_id: data.deal_id,
    product_id: data.product_id,
    quantity: data.quantity,
    unit_cents: data.unit_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('deal_products', id);
}

function list(store) {
  return store.all('deal_products');
}

module.exports = { create, get, list };
