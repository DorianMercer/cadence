'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/tags');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', color: 'sample' });
check(repo.get(store, row.id).id === row.id, 'tags create/get');
check(repo.list(store).length === 1, 'tags list');
