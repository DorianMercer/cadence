'use strict';

// Repository for `contacts`.
function create(store, data) {
  return store.insert('contacts', {
    account_id: data.account_id,
    name: data.name,
    title: data.title,
    email: data.email,
    phone: data.phone,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('contacts', id);
}

function list(store) {
  return store.all('contacts');
}

module.exports = { create, get, list };
