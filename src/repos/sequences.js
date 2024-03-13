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

function byOrg(store, orgId) {
  return store.find('sequences', (s) => s.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('sequences', id, patch);
}

function remove(store, id) {
  return store.remove('sequences', id);
}

module.exports = { create, get, list, byOrg, update, remove };
