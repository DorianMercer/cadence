'use strict';

// Repository for `sequences`.
function create(store, data) {
  return store.insert('sequences', {
    org_id: data.org_id,
    name: data.name,
    active: data.active,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('sequences', id);
}

function list(store) {
  return store.all('sequences');
}

module.exports = { create, get, list };
