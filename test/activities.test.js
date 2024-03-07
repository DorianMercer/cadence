'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/activities');

const store = new Store();
const row = repo.create(store, { account_id: 1, deal_id: 1, user_id: 1, kind: 'sample', subject: 'sample', at: 'sample' });
check(repo.get(store, row.id).id === row.id, 'activities create/get');
check(repo.list(store).length === 1, 'activities list');
