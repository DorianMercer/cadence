'use strict';

// Repository for `stages`.
function create(store, data) {
  return store.insert('stages', {
    pipeline_id: data.pipeline_id,
    name: data.name,
    position: data.position,
    probability: data.probability,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('stages', id);
}

function list(store) {
  return store.all('stages');
}

module.exports = { create, get, list };
