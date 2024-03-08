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

module.exports = { create, get };
