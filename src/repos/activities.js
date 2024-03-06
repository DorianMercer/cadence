'use strict';

// Repository for `activities`.
function create(store, data) {
  return store.insert('activities', {
    account_id: data.account_id,
    deal_id: data.deal_id,
    user_id: data.user_id,
    kind: data.kind,
    subject: data.subject,
    at: data.at,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('activities', id);
}

function list(store) {
  return store.all('activities');
}

function byAccount(store, accountId) {
  return store.find('activities', (a) => a.account_id === accountId);
}

function byDeal(store, dealId) {
  return store.find('activities', (a) => a.deal_id === dealId);
}

function update(store, id, patch) {
  return store.update('activities', id, patch);
}

function remove(store, id) {
  return store.remove('activities', id);
}

module.exports = { create, get, list, byAccount, byDeal, update, remove };
