'use strict';

// Repository for `tasks`.
function create(store, data) {
  return store.insert('tasks', {
    user_id: data.user_id,
    deal_id: data.deal_id,
    title: data.title,
    due_on: data.due_on,
    done: data.done,
    createdAt: data.createdAt || new Date().toISOString(),
  });
}

function get(store, id) {
  return store.get('tasks', id);
}

function list(store) {
  return store.all('tasks');
}

function byUser(store, userId) {
  return store.find('tasks', (t) => t.user_id === userId);
}

function update(store, id, patch) {
  return store.update('tasks', id, patch);
}

function remove(store, id) {
  return store.remove('tasks', id);
}

module.exports = { create, get, list, byUser, update, remove };
