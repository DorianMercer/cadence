'use strict';

const deals = require('../repos/deals');
const stages = require('../repos/stages');

function stageProbability(store, stageId) {
  const s = stages.get(store, stageId);
  return s ? Number(s.probability) : 0;
}

// Weighted pipeline for an owner in a close month = sum(amount x stage probability).
function weightedPipeline(store, ownerId, month) {
  return deals.byOwner(store, ownerId)
    .filter((d) => d.status === 'open' && d.close_month === month)
    .reduce((a, d) => a + Math.round(Number(d.amount_cents) * stageProbability(store, d.stage_id) / 100), 0);
}

// Forecast categories: closed-won, commit (won + >=70% deals), best-case (won +
// >=30% deals) and the probability-weighted number.
function categories(store, ownerId, month) {
  const mine = deals.byOwner(store, ownerId).filter((d) => d.close_month === month);
  const won = mine.filter((d) => d.status === 'won').reduce((a, d) => a + Number(d.amount_cents), 0);
  const open = mine.filter((d) => d.status === 'open');
  const commit = open.filter((d) => stageProbability(store, d.stage_id) >= 70).reduce((a, d) => a + Number(d.amount_cents), 0);
  const best = open.filter((d) => stageProbability(store, d.stage_id) >= 30).reduce((a, d) => a + Number(d.amount_cents), 0);
  return { won, commit: won + commit, bestCase: won + best, weighted: won + weightedPipeline(store, ownerId, month) };
}

module.exports = { stageProbability, weightedPipeline, categories };
