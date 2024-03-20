'use strict';

// Repository for `quotas`.
function create(store, data) {
  return store.insert('quotas', {
    user_id: data.user_id,
    period: data.period,
    amount_cents: data.amount_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('quotas', id);
}

function list(store) {
  return store.all('quotas');
}

function byUser(store, userId) {
  return store.find('quotas', (q) => q.user_id === userId);
}

function update(store, id, patch) {
  return store.update('quotas', id, patch);
}

function remove(store, id) {
  return store.remove('quotas', id);
}

module.exports = { create, get, list, byUser, update, remove };
