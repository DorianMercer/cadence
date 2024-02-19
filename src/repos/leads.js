'use strict';

// Repository for `leads`.
function create(store, data) {
  return store.insert('leads', {
    org_id: data.org_id,
    source_id: data.source_id,
    owner_id: data.owner_id,
    name: data.name,
    company: data.company,
    email: data.email,
    company_size: data.company_size,
    budget_cents: data.budget_cents,
    engagement: data.engagement,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('leads', id);
}

function list(store) {
  return store.all('leads');
}

function byOrg(store, orgId) {
  return store.find('leads', (l) => l.org_id === orgId);
}

function update(store, id, patch) {
  return store.update('leads', id, patch);
}

function remove(store, id) {
  return store.remove('leads', id);
}

module.exports = { create, get, list, byOrg, update, remove };
