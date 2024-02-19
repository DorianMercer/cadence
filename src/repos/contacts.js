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

function byAccount(store, accountId) {
  return store.find('contacts', (c) => c.account_id === accountId);
}

function byEmail(store, email) {
  return store.findOne('contacts', (c) => c.email === email);
}

function update(store, id, patch) {
  return store.update('contacts', id, patch);
}

function remove(store, id) {
  return store.remove('contacts', id);
}

module.exports = { create, get, list, byAccount, byEmail, update, remove };
