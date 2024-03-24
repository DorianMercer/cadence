'use strict';

// Repository for `forecasts`.
function create(store, data) {
  return store.insert('forecasts', {
    user_id: data.user_id,
    period: data.period,
    category: data.category,
    amount_cents: data.amount_cents,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('forecasts', id);
}

function list(store) {
  return store.all('forecasts');
}

function byUser(store, userId) {
  return store.find('forecasts', (f) => f.user_id === userId);
}

function update(store, id, patch) {
  return store.update('forecasts', id, patch);
}

function remove(store, id) {
  return store.remove('forecasts', id);
}

module.exports = { create, get, list, byUser, update, remove };
