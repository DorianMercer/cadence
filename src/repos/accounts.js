'use strict';

// Repository for `accounts`.
function create(store, data) {
  return store.insert('accounts', {
    org_id: data.org_id,
    owner_id: data.owner_id,
    name: data.name,
    domain: data.domain,
    industry: data.industry,
    employees: data.employees,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('accounts', id);
}

function list(store) {
  return store.all('accounts');
}

function byOrg(store, orgId) {
  return store.find('accounts', (a) => a.org_id === orgId);
}

function byOwner(store, ownerId) {
  return store.find('accounts', (a) => a.owner_id === ownerId);
}

function update(store, id, patch) {
  return store.update('accounts', id, patch);
}

function remove(store, id) {
  return store.remove('accounts', id);
}

module.exports = { create, get, list, byOrg, byOwner, update, remove };
