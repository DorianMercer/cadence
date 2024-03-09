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

module.exports = { create, get };
