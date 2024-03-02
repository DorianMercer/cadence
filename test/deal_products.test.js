'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/deal_products');

const store = new Store();
const row = repo.create(store, { deal_id: 1, product_id: 1, quantity: 2, unit_cents: 1000 });
check(repo.get(store, row.id).id === row.id, 'deal_products create/get');
check(repo.list(store).length === 1, 'deal_products list');
