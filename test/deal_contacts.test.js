'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/deal_contacts');

const store = new Store();
const row = repo.create(store, { deal_id: 1, contact_id: 1, role: 'sample' });
check(repo.get(store, row.id).id === row.id, 'deal_contacts create/get');
check(repo.list(store).length === 1, 'deal_contacts list');
