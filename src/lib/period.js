'use strict';
// Quarter label for a YYYY-MM month, e.g. '2024-05' -> 'Q2 2024'.
function quarter(month) { const [y, m] = String(month).split('-').map(Number); return 'Q' + Math.ceil(m / 3) + ' ' + y; }
module.exports = { quarter };
