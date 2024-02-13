'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/leads');

const store = new Store();
const row = repo.create(store, { org_id: 1, source_id: 1, owner_id: 1, name: 'sample', company: 'sample', email: 'sample', company_size: 'sample', budget_cents: 1000, engagement: 'sample', status: 'sample' });
check(repo.get(store, row.id).id === row.id, 'leads create/get');
check(repo.list(store).length === 1, 'leads list');
