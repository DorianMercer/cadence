'use strict';
// Pipeline coverage ratio = open pipeline / remaining quota gap.
function coverage(pipelineCents, gapCents) { return gapCents > 0 ? Math.round((pipelineCents / gapCents) * 10) / 10 : 0; }
module.exports = { coverage };
