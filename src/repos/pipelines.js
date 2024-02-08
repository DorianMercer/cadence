'use strict';

// Repository for `pipelines`.
function create(store, data) {
  return store.insert('pipelines', {
    org_id: data.org_id,
    name: data.name,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('pipelines', id);
}

function list(store) {
  return store.all('pipelines');
}

module.exports = { create, get, list };
