'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/sequences');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample', active: true });
check(repo.get(store, row.id).id === row.id, 'sequences create/get');
check(repo.list(store).length === 1, 'sequences list');
