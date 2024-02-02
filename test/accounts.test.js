'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/accounts');

const store = new Store();
const row = repo.create(store, { org_id: 1, owner_id: 1, name: 'sample', domain: 'sample', industry: 'sample', employees: 'sample' });
check(repo.get(store, row.id).id === row.id, 'accounts create/get');
check(repo.list(store).length === 1, 'accounts list');
