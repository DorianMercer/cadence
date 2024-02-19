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

function byPipeline(store, pipelineId) {
  return store.find('stages', (s) => s.pipeline_id === pipelineId).sort((a,b)=> a.position - b.position);
}

function update(store, id, patch) {
  return store.update('stages', id, patch);
}

function remove(store, id) {
  return store.remove('stages', id);
}

module.exports = { create, get, list, byPipeline, update, remove };
