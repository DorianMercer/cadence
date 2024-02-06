'use strict';

// Repository for `lead_sources`.
function create(store, data) {
  return store.insert('lead_sources', {
    org_id: data.org_id,
    name: data.name,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('lead_sources', id);
}

function list(store) {
  return store.all('lead_sources');
}

function byOrg(store, orgId) {
  return store.find('lead_sources', (s) => s.org_id === orgId);
}

module.exports = { create, get, list, byOrg };
