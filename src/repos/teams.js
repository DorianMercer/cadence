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

function byOrg(store, orgId) {
  return store.find('teams', (t) => t.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('teams', id, patch);
}

function remove(store, id) {
  return store.remove('teams', id);
}

module.exports = { create, get, list, byOrg, update, remove };
