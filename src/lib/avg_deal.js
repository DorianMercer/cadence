'use strict';
function avg(deals) { if (!deals.length) return 0; return Math.round(deals.reduce((a, d) => a + Number(d.amount_cents), 0) / deals.length); }
module.exports = { avg };
