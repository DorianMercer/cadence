'use strict';
const COLORS = { A: '#059669', B: '#2563eb', C: '#f59e0b', D: '#94a3b8' };
function color(grade) { return COLORS[grade] || '#94a3b8'; }
module.exports = { COLORS, color };
