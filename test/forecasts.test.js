'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/forecasts');

const store = new Store();
const row = repo.create(store, { user_id: 1, period: 'sample', category: 'sample', amount_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'forecasts create/get');
check(repo.list(store).length === 1, 'forecasts list');
