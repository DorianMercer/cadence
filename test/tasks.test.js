'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/tasks');

const store = new Store();
const row = repo.create(store, { user_id: 1, deal_id: 1, title: 'sample', due_on: 'sample', done: 'sample' });
check(repo.get(store, row.id).id === row.id, 'tasks create/get');
check(repo.list(store).length === 1, 'tasks list');
