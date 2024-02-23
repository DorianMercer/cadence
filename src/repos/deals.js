'use strict';

// Repository for `deals`.
function create(store, data) {
  return store.insert('deals', {
    account_id: data.account_id,
    pipeline_id: data.pipeline_id,
    stage_id: data.stage_id,
    owner_id: data.owner_id,
    title: data.title,
    amount_cents: data.amount_cents,
    close_month: data.close_month,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('deals', id);
}

function list(store) {
  return store.all('deals');
}

function byOwner(store, ownerId) {
  return store.find('deals', (d) => d.owner_id === ownerId);
}

function byAccount(store, accountId) {
  return store.find('deals', (d) => d.account_id === accountId);
}

function byStage(store, stageId) {
  return store.find('deals', (d) => d.stage_id === stageId);
}

function update(store, id, patch) {
  return store.update('deals', id, patch);
}

function remove(store, id) {
  return store.remove('deals', id);
}

module.exports = { create, get, list, byOwner, byAccount, byStage, update, remove };
