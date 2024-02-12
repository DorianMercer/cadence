'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/lead_sources');

const store = new Store();
const row = repo.create(store, { org_id: 1, name: 'sample' });
check(repo.get(store, row.id).id === row.id, 'lead_sources create/get');
check(repo.list(store).length === 1, 'lead_sources list');
