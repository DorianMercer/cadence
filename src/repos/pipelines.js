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

function byOrg(store, orgId) {
  return store.find('pipelines', (p) => p.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('pipelines', id, patch);
}

function remove(store, id) {
  return store.remove('pipelines', id);
}

module.exports = { create, get, list, byOrg, update, remove };
