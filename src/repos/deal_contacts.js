'use strict';

// Repository for `deal_contacts`.
function create(store, data) {
  return store.insert('deal_contacts', {
    deal_id: data.deal_id,
    contact_id: data.contact_id,
    role: data.role,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('deal_contacts', id);
}

function list(store) {
  return store.all('deal_contacts');
}

function byDeal(store, dealId) {
  return store.find('deal_contacts', (x) => x.deal_id === dealId);
}

function update(store, id, patch) {
  return store.update('deal_contacts', id, patch);
}

function remove(store, id) {
  return store.remove('deal_contacts', id);
}

module.exports = { create, get, list, byDeal, update, remove };
