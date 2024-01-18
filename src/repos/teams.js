'use strict';

// Repository for `teams`.
function create(store, data) {
  return store.insert('teams', {
    org_id: data.org_id,
    name: data.name,
    region: data.region,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('teams', id);
}

function list(store) {
  return store.all('teams');
}

module.exports = { create, get, list };
