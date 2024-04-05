'use strict';
// Sales velocity = deals x avg deal x win-rate / cycle length (days).
function velocity(nDeals, avgCents, winRate, cycleDays) { return cycleDays ? Math.round((nDeals * avgCents * winRate) / cycleDays) : 0; }
module.exports = { velocity };
