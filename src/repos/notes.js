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

module.exports = { create, get };
