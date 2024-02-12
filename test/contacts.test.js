'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/contacts');

const store = new Store();
const row = repo.create(store, { account_id: 1, name: 'sample', title: 'sample', email: 'sample', phone: 'sample' });
check(repo.get(store, row.id).id === row.id, 'contacts create/get');
check(repo.list(store).length === 1, 'contacts list');
