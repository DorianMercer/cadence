'use strict';
// Approval tier required for a discount percent.
function approver(pct) { if (pct <= 10) return 'rep'; if (pct <= 20) return 'manager'; if (pct <= 30) return 'director'; return 'vp'; }
module.exports = { approver };
