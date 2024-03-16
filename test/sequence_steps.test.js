'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/sequence_steps');

const store = new Store();
const row = repo.create(store, { sequence_id: 1, day: 'sample', kind: 'sample', template: 'sample' });
check(repo.get(store, row.id).id === row.id, 'sequence_steps create/get');
check(repo.list(store).length === 1, 'sequence_steps list');
