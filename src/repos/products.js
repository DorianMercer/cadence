'use strict';

// Repository for `products`.
function create(store, data) {
  return store.insert('products', {
    org_id: data.org_id,
    name: data.name,
    unit_cents: data.unit_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('products', id);
}

function list(store) {
  return store.all('products');
}

function byOrg(store, orgId) {
  return store.find('products', (p) => p.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('products', id, patch);
}

function remove(store, id) {
  return store.remove('products', id);
}

module.exports = { create, get, list, byOrg, update, remove };
