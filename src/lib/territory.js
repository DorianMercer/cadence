'use strict';
// Assign an account to a territory by region, falling back to 'unassigned'.
function assign(region, map) { return (map && map[region]) || 'unassigned'; }
module.exports = { assign };
