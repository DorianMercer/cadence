'use strict';
// A deal is stalled if it has sat in its stage longer than the stage's threshold.
function isStalled(daysInStage, thresholdDays) { return daysInStage > (thresholdDays || 21); }
module.exports = { isStalled };
