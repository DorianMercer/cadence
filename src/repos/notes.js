'use strict';

// Repository for `notes`.
function create(store, data) {
  return store.insert('notes', {
    account_id: data.account_id,
    author: data.author,
    body: data.body,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('notes', id);
}

function list(store) {
  return store.all('notes');
}

function byAccount(store, accountId) {
  return store.find('notes', (n) => n.account_id === accountId);
}

function update(store, id, patch) {
  return store.update('notes', id, patch);
}

function remove(store, id) {
  return store.remove('notes', id);
}

module.exports = { create, get, list, byAccount, update, remove };
