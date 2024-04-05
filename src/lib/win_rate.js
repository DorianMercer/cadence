'use strict';
function winRate(won, lost) { const t = won + lost; return t ? Math.round((won / t) * 1000) / 10 : 0; }
module.exports = { winRate };
