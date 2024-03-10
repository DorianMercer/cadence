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

module.exports = { create, get };
