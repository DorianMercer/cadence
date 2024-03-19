'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/sequence_enrollments');

const store = new Store();
const row = repo.create(store, { sequence_id: 1, contact_id: 1, current_day: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'sequence_enrollments create/get');
check(repo.list(store).length === 1, 'sequence_enrollments list');
