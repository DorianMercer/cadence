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

module.exports = { create, get, list };
