'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/notes');

const store = new Store();
const row = repo.create(store, { account_id: 1, author: 'sample', body: 'sample' });
check(repo.get(store, row.id).id === row.id, 'notes create/get');
check(repo.list(store).length === 1, 'notes list');
