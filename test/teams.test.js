'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/teams');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', region: 'sample' });
check(repo.get(store, row.id).id === row.id, 'teams create/get');
check(repo.list(store).length === 1, 'teams list');
