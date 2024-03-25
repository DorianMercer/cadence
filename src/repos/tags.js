'use strict';

// Repository for `tags`.
function create(store, data) {
  return store.insert('tags', {
    org_id: data.org_id,
    name: data.name,
    color: data.color,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('tags', id);
}

function list(store) {
  return store.all('tags');
}

function byOrg(store, orgId) {
  return store.find('tags', (t) => t.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('tags', id, patch);
}

function remove(store, id) {
  return store.remove('tags', id);
}

module.exports = { create, get, list, byOrg, update, remove };
