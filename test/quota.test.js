'use strict';
const { Store } = require('../src/store');
const deals = require('../src/repos/deals');
const { attainment, closedWon } = require('../src/services/quota');
const store = new Store();
deals.create(store, { account_id: 1, pipeline_id: 1, stage_id: 1, owner_id: 5, title: 'A', amount_cents: 4000000, close_month: '2024-06', status: 'won' });
deals.create(store, { account_id: 2, pipeline_id: 1, stage_id: 1, owner_id: 5, title: 'B', amount_cents: 2000000, close_month: '2024-06', status: 'open' });
check(closedWon(store, 5, '2024-06') === 4000000, 'only won deals count');
check(attainment(store, 5, '2024-06', 5000000).pct === 80, '4m of 5m quota = 80%');
