'use strict';
function dollars(cents) { return '$' + (cents / 100).toLocaleString('en-US', { maximumFractionDigits: 0 }); }
module.exports = { dollars };
