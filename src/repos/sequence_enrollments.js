'use strict';

// Repository for `sequence_enrollments`.
function create(store, data) {
  return store.insert('sequence_enrollments', {
    sequence_id: data.sequence_id,
    contact_id: data.contact_id,
    current_day: data.current_day,
    status: data.status,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('sequence_enrollments', id);
}

function list(store) {
  return store.all('sequence_enrollments');
}

function bySequence(store, sequenceId) {
  return store.find('sequence_enrollments', (e) => e.sequence_id === sequenceId);
}

function update(store, id, patch) {
  return store.update('sequence_enrollments', id, patch);
}

function remove(store, id) {
  return store.remove('sequence_enrollments', id);
}

module.exports = { create, get, list, bySequence, update, remove };
