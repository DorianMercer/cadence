'use strict';

const deals = require('../repos/deals');

// Closed-won total for an owner in a period.
function closedWon(store, ownerId, month) {
  return deals.byOwner(store, ownerId)
    .filter((d) => d.status === 'won' && d.close_month === month)
    .reduce((a, d) => a + Number(d.amount_cents), 0);
}

// Attainment against a quota (percent).
function attainment(store, ownerId, month, quotaCents) {
  const won = closedWon(store, ownerId, month);
  return { won, quota: quotaCents, pct: quotaCents ? Math.round((won / quotaCents) * 1000) / 10 : 0 };
}

module.exports = { closedWon, attainment };
