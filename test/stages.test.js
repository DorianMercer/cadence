'use strict';
const { Store } = require('../src/store');
const repo = require('../src/repos/stages');

const store = new Store();
const row = repo.create(store, { pipeline_id: 1, name: 'sample', position: 'sample', probability: 'sample' });
check(repo.get(store, row.id).id === row.id, 'stages create/get');
check(repo.list(store).length === 1, 'stages list');
