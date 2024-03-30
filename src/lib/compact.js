'use strict';
// Compact currency: 1250000 -> '$12.5k', 3400000 -> '$34k'.
function compact(cents) { const d = cents / 100; if (d >= 1e6) return '$' + (d / 1e6).toFixed(1).replace(/\.0$/, '') + 'M'; if (d >= 1e3) return '$' + Math.round(d / 1e3) + 'k'; return '$' + d; }
module.exports = { compact };
