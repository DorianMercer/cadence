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

function byDeal(store, dealId) {
  return store.find('deal_products', (l) => l.deal_id === dealId);
}

function update(store, id, patch) {
  return store.update('deal_products', id, patch);
}

function remove(store, id) {
  return store.remove('deal_products', id);
}

module.exports = { create, get, list, byDeal, update, remove };
