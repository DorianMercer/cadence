'use strict';

const deals = require('../repos/deals');
const stages = require('../repos/stages');

function advance(store, deal, toStageId) {
  return deals.update(store, deal.id, { stage_id: toStageId });
}

function win(store, deal) {
  return deals.update(store, deal.id, { status: 'won' });
}

function lose(store, deal) {
  return deals.update(store, deal.id, { status: 'lost' });
}

// Count of deals in each stage of a pipeline (the kanban board totals).
function stageCounts(store, pipelineId) {
  return stages.byPipeline(store, pipelineId).map((s) => ({
    stage: s.name,
    count: deals.byStage(store, s.id).filter((d) => d.status === 'open').length,
    value: deals.byStage(store, s.id).filter((d) => d.status === 'open').reduce((a, d) => a + Number(d.amount_cents), 0),
  }));
}

module.exports = { advance, win, lose, stageCounts };
