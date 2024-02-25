'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/deals');

const store = new Store();
const row = repo.create(store, { account_id: 1, pipeline_id: 1, stage_id: 1, owner_id: 1, title: 'sample', amount_cents: 1000, close_month: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'deals create/get');
check(repo.list(store).length === 1, 'deals list');
