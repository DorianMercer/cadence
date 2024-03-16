'use strict';

// Repository for `sequence_steps`.
function create(store, data) {
  return store.insert('sequence_steps', {
    sequence_id: data.sequence_id,
    day: data.day,
    kind: data.kind,
    template: data.template,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('sequence_steps', id);
}

function list(store) {
  return store.all('sequence_steps');
}

function bySequence(store, sequenceId) {
  return store.find('sequence_steps', (s) => s.sequence_id === sequenceId).sort((a,b)=> a.day - b.day);
}

function update(store, id, patch) {
  return store.update('sequence_steps', id, patch);
}

function remove(store, id) {
  return store.remove('sequence_steps', id);
}

module.exports = { create, get, list, bySequence, update, remove };
