'use strict';
const { Store } = require('../src/store');
const organizations = require('../src/repos/organizations');
const pipelines = require('../src/repos/pipelines');
const stages = require('../src/repos/stages');
function seed(store) {
  store = store || new Store();
  const org = organizations.create(store, { name: 'Cadence Sales', slug: 'cadence' });
  const pl = pipelines.create(store, { org_id: org.id, name: 'New Business' });
  [['Discovery', 10], ['Qualification', 25], ['Proposal', 50], ['Negotiation', 75], ['Closed Won', 100]]
    .forEach(([n, p], i) => stages.create(store, { pipeline_id: pl.id, name: n, position: i + 1, probability: p }));
  return store;
}
module.exports = { seed };
if (require.main === module) { seed(); console.log('seeded demo org'); }
